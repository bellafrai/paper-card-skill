import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const [selection, port = '8765', mode = 'card', output = tmpdir()] = process.argv.slice(2);
const ids = [...new Set(selection?.split(',') ?? [])];
if (!ids.length || ids.some(id => !/^[a-z][a-z0-9-]*$/i.test(id)) || !['card', 'quick', 'touch'].includes(mode) ||
    !/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  console.error('Usage: node preview.mjs <id[,id...]> [port] [card|quick|touch] [output-dir]');
  process.exit(1);
}
const previewPage = new URL('http://127.0.0.1:' + port + '/dev.html');

async function debuggerAddress(profile, closed) {
  const deadline = AbortSignal.timeout(10_000);
  const exited = closed.then(() => { throw new Error('Chrome exited during startup'); });
  while (true) {
    const contents = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (contents) return 'http://127.0.0.1:' + contents.split('\n')[0];
    await Promise.race([exited, delay(35, undefined, { signal: deadline })]);
  }
}

async function openTab(address) {
  const response = await fetch(address + '/json/new?about:blank', {
    method: 'PUT', signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error('Could not create a preview tab (' + response.status + ')');
  const { id, webSocketDebuggerUrl } = await response.json();
  const socket = new WebSocket(webSocketDebuggerUrl);
  const pending = new Map();
  const errors = [];
  let nextId = 0;

  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const reply = pending.get(message.id);
    if (reply) {
      pending.delete(message.id);
      if (message.error) reply.reject(new Error(message.error.message));
      else reply.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') {
      const details = message.params.exceptionDetails;
      const description = details.exception?.description || details.text;
      const location = details.url && [
        new URL(details.url, previewPage).pathname.slice(1), details.lineNumber + 1, details.columnNumber + 1,
      ].join(':');
      errors.push(location ? description + '\n' + location : description);
    }
  });
  socket.addEventListener('close', () => {
    for (const reply of pending.values()) reply.reject(new Error('Chrome disconnected'));
    pending.clear();
  });
  try {
    await once(socket, 'open', { signal: AbortSignal.timeout(5_000) });
  } catch (error) {
    socket.close();
    throw error;
  }

  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (socket.readyState !== WebSocket.OPEN) return reject(new Error('Chrome disconnected'));
      const key = ++nextId;
      const timer = setTimeout(() => {
        pending.delete(key);
        reject(new Error(method + ' timed out'));
      }, 12_000);
      pending.set(key, {
        resolve(result) { clearTimeout(timer); resolve(result); },
        reject(error) { clearTimeout(timer); reject(error); },
      });
      socket.send(JSON.stringify({ id: key, method, params }));
    });
  }

  return {
    command, errors,
    async close() {
      socket.close();
      await fetch(address + '/json/close/' + id, { signal: AbortSignal.timeout(3_000) }).catch(() => {});
    },
  };
}

async function evaluate(tab, expression) {
  const result = await tab.command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

async function checkDesign(tab, id) {
  if (tab.errors.length) throw new Error(tab.errors[0]);
  const status = await evaluate(tab, `({
    error: window.__previewError,
    actual: window.__ready === true ? Card.design : null,
  })`);
  if (status.error) throw new Error(status.error);
  if (status.actual && status.actual !== id) {
    throw new Error('The preview loaded "' + status.actual + '" in place of "' + id + '". Check registration.');
  }
  return status.actual === id;
}

function resize(tab, width, height) {
  return tab.command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
}

async function capture(tab, id) {
  const { data } = await tab.command('Page.captureScreenshot', {
    format: 'png', fromSurface: true, optimizeForSpeed: true,
  });
  await checkDesign(tab, id);
  return Buffer.from(data, 'base64');
}

async function preview(address, id) {
  const started = performance.now();
  let stage = 'open browser tab';
  let tab;
  try {
    tab = await openTab(address);
    await tab.command('Runtime.enable');
    stage = 'load card';
    await resize(tab, 760, 1000);
    const url = new URL(previewPage);
    url.search = new URLSearchParams({ d: id, state: 'out', zoom: '1', preview: '1' });
    const navigation = await tab.command('Page.navigate', { url: url.href });
    if (navigation.errorText) throw new Error(navigation.errorText);
    const deadline = AbortSignal.timeout(20_000);
    while (!(await checkDesign(tab, id))) {
      if (deadline.aborted) throw new Error('Card did not become ready. Check the local preview page and assets.');
      await delay(60);
    }

    stage = 'capture cover';
    const shots = [['front', await capture(tab, id)]];
    if (mode === 'touch') {
      // glide the mouse in from the left edge to the card centre, then hold the button down there,
      // so the design's pointer() and press() hooks run; the frame is taken while the button is held.
      stage = 'test the interaction';
      const box = await evaluate(tab, `(() => { Card.hoverOpen = false; const b = document.getElementById('frontArt').getBoundingClientRect();
        return { x: b.left, y: b.top, w: b.width, h: b.height }; })()`);
      const at = (fx, fy) => ({ x: box.x + box.w * fx, y: box.y + box.h * fy });
      const mouse = (type, p, extra = {}) => tab.command('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, ...extra });
      for (let i = 0; i <= 12; i++) { await mouse('mouseMoved', at(.1 + .4 * i / 12, .45 + .1 * i / 12)); await delay(35); }
      await mouse('mousePressed', at(.5, .55), { button: 'left', clickCount: 1 });
      await delay(700);
      shots.push(['touch', await capture(tab, id)]);
      await mouse('mouseMoved', at(.5, .95), { button: 'left' }); // drag away so releasing never counts as a tap
      await mouse('mouseReleased', at(.5, .95), { button: 'left', clickCount: 1 });
    }
    if (mode === 'card' || mode === 'touch') {
      stage = 'capture inside';
      await resize(tab, 1200, 900);
      await evaluate(tab, `(async () => {
        document.body.classList.remove('zoom');
        Card.show('open');
        Card.fit();
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      })()`);
      shots.push(['open', await capture(tab, id)]);
    }

    stage = 'write previews';
    for (const [name, image] of shots) {
      const path = join(output, id + '-' + name + '.png');
      await writeFile(path, image);
      console.log(path);
    }
    console.error(id + ' rendered in ' + ((performance.now() - started) / 1000).toFixed(1) + 's');
    return true;
  } catch (error) {
    console.error(id + ' could not ' + stage + '. ' + error.message);
    return false;
  } finally {
    await tab?.close();
  }
}

try {
  const response = await fetch(previewPage, { method: 'HEAD', signal: AbortSignal.timeout(3_000) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
} catch (error) {
  console.error('Cannot load ' + previewPage.href + '. Start a local server in the card project. ' + error.message);
  process.exit(1);
}

const started = performance.now();
const profile = await mkdtemp(join(tmpdir(), 'paper-preview-'));
const chromePath = process.env.PAPER_CARD_CHROME ||
  (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const chrome = spawn(chromePath, [
  '--headless', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { stdio: 'ignore' });
const closed = once(chrome, 'close').catch(error => {
  throw new Error(`Could not start Chrome at ${chromePath}. Set PAPER_CARD_CHROME to the browser executable. ${error.message}`);
});
closed.catch(() => {}); // Startup errors are reported by debuggerAddress().

try {
  const address = await debuggerAddress(profile, closed);
  await mkdir(output, { recursive: true });
  const failed = [];
  // Two tabs keep the browser busy without giving every card its own Chrome process.
  const queue = ids.values();
  await Promise.all(Array.from({ length: Math.min(ids.length, 2) }, async () => {
    for (const id of queue) {
      if (!(await preview(address, id))) failed.push(id);
    }
  }));
  if (ids.length > 1) {
    console.error((ids.length - failed.length) + '/' + ids.length + ' cards rendered in ' +
      ((performance.now() - started) / 1000).toFixed(1) + 's');
    if (failed.length) console.error('Retry cards ' + failed.join(','));
  }
  if (failed.length) process.exitCode = 1;
} catch (error) {
  console.error('Preview failed. ' + error.message);
  process.exitCode = 1;
} finally {
  chrome.kill();
  await closed.catch(() => {});
  await rm(profile, { recursive: true, force: true });
}
