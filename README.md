# Paper Card skill

An agent skill that turns any photo into a cute, animated paper-cut Christmas card.

Give your AI coding agent a photo of your friends, your cat, your house or your favourite mug. It redraws the subject
as a hand-painted paper cut-out that still looks like them. The card has layered paper depth, falling snow and a small
interaction when you hover or tap. The inside has a matching illustration and a short greeting.

| Cover | Inside |
| --- | --- |
| <img src="docs/snowman-front.png" width="320" alt="Paper-cut snowman card cover"> | <img src="docs/snowman-open.png" width="420" alt="The snowman card opened, with a greeting inside"> |

It's a plain [Agent Skill](https://agentskills.io) (a `SKILL.md` with references and scripts), so it works with
Claude Code, Codex, Cursor and any other agent that reads skills.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add bellafrai/paper-card-skill
```

Or copy the folder into your agent's skills directory:

```sh
git clone https://github.com/bellafrai/paper-card-skill
cp -R paper-card-skill/skills/paper-card ~/.claude/skills/   # Claude Code
cp -R paper-card-skill/skills/paper-card ~/.agents/skills/   # Codex and other agents
```

## Make a card

Attach a photo and ask your agent:

> Turn this photo into a paper Christmas card. Keep them recognizable and show me the front and inside.

The agent creates a card project folder (the small card engine plus five example cards), draws your card as
`designs/<id>.js`, and screenshots the front and inside. To play with the live card, run this in the project folder:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/dev.html?d=<id>&state=out`.

Previews need Python 3, Node.js 22+, Chrome or Chromium, zsh and Perl. Set `PAPER_CARD_CHROME` to your browser
executable if Chrome isn't in the default macOS location.

## What's inside

- `skills/paper-card/SKILL.md` - the workflow the agent follows
- `skills/paper-card/references/` - style guide, likeness tips, safety guardrails, review checklist and engine recipes
- `skills/paper-card/scripts/` - create, register and screenshot designs
- `skills/paper-card/assets/starter/` - the card engine and example cards (globe, sled, ski, nut, cozy)

MIT licensed. See [LICENSE](LICENSE).
