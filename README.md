# myskills

Open-source Codex skills for small, durable workflows.

## Skills

- `notetaker`: writes and maintains durable project memory so future Codex sessions can preserve what was discussed, decided, changed, completed, why it happened, and what should happen next. It includes reusable document structures.
- `repo-starter`: initializes or audits a new repository baseline before the first commit or push, including visibility, privacy, `.gitignore`, documentation, AGENTS.md, and optional GitDCY checks.
- `safe-yeet`: default publish workflow for local git changes. It commits and pushes with an explicit privacy, secret, and genericity gate before publishing, and works without the GitHub plugin.
- `decision-lenses`: reviews a medium- or high-impact decision through built-in SEO, marketing, engineering, and infrastructure perspectives, then returns one practical recommendation.
- `lean-engineering`: an engineering philosophy for designing, building, reviewing and refactoring software: keep it simple, small parts that compose, few dependencies, generic not personal, secure by default, never destructive, measured, documented.
- `wrap-up`: closes a long agent session without losing its context: the handoff where the folder keeps its state, corrections turned into rules, a project memory, what is unpushed or waiting, and the line that starts the next session.
- `way-of-working`: the general way of working for coding agents, loaded at the start of every session: never destructive, plans before changes, one open list, checks before shipping, commits, how to report. A person's own facts (devices, accounts, boundaries) stay in their own private rules file; `references/owner-rules-template.md` is its outline.
- `writing-docs`: how to write documentation so it reads like Python's, Go's or Rust's docs, with each rule's source.
- `web-sources`: save every web page read for a fact as text in `~/Documents/fetchedwebpages/` (outside every repository, shared by all sessions) and search it before the next lookup; `scripts/archive-source.mjs` does both.
- `draft-message`: writes a mail or chat message in the user's name (Dutch or English) with the checks drafts fail on: channel, what the recipient can know, the sender's role, facts with their source, recomputed numbers, never sent. The sender's own voice is a file of their own that their agent rules name; its Outlook web steps are in `references/`, and `hooks/` has an optional Claude Code hook that loads it when a prompt asks for a message.

## What is not Markdown

A skill is Markdown that an agent reads; three carry a small program beside it:

- `notetaker/scripts/doc_check.py` (Python, standard library only, tests in `scripts/tests/`): checks a repository's
  docs against the documentation model (sizes, links, every page reachable, one open list), configured by the
  repository's `docs-check.toml`. Repositories run it from their commit check and nightly tests, so a change to it
  changes what they accept: run `python3 -m unittest discover -s notetaker/scripts/tests` before pushing.
- `draft-message/hooks/prompt-trigger.sh`: the optional Claude Code hook above.
- `web-sources/scripts/archive-source.mjs` (Node 18 or newer, no dependencies): saves and searches web pages.

Python's caches are ignored (`.gitignore`); nothing generated is committed.

## Use

Install or copy the skill folders into your Codex skills directory, then invoke them as `$notetaker`, `$repo-starter`, `$safe-yeet`, `$decision-lenses`, `$lean-engineering`, `$wrap-up` or `$draft-message`.

```bash
cp -R notetaker repo-starter safe-yeet decision-lenses lean-engineering wrap-up draft-message "${CODEX_HOME:-$HOME/.codex}/skills/"
```

## License

MIT
