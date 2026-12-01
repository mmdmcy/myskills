# Owner rules template

Copy this file into the owner's private fleet folder as `agents/AGENTS.md`, fill in the placeholders, and point every agent's instructions file at it.
It holds the personal part of the rules: the general part is the `way-of-working` skill.
Where the two differ, this file wins.
Keep it private: it names people, devices and accounts.
Keep each rule's reason, with the owner's words and the date, in a reasons file beside it (`agents/why.md`).

```markdown
# Rules for every agent on OWNER's devices

Every coding agent here loads this file and the `way-of-working` skill.
Reasons for each rule: [why.md](why.md).

## Owner

- Name: OWNER_NAME
- Addressed as: FORM_OF_ADDRESS
- Language for answers: LANGUAGE
- Commit author: GIT_USER

## Devices

| Device | System | Role | Always on | May be tested on |
|---|---|---|---|---|
| DEVICE_1 | OS | ROLE | yes / no | yes / no |
| DEVICE_2 | OS | ROLE | yes / no | yes / no |

- Held while in use: DEVICE (how to hold it: HOLD_COMMAND)
- Kept for one purpose, never a test device: DEVICE
- Reach a device with: REMOTE_TOOL

## Repositories

| Repository | Home (origin) | Mirrors | Public |
|---|---|---|---|
| REPO | REMOTE_URL | MIRROR or none | yes / no |

- Where repositories may live: RULES_FILE

## Accounts and boundaries

- Secrets: SECRET_TOOL; private folders never read: PATHS
- Employer or customer work stays on: MACHINE; leaves only through: HANDOVER_METHOD
- Accounts and their separate profiles: PROFILE (purpose)
- Browser for agents: AGENT_BROWSER; the owner's own browser only when asked

## Where things live

- Open list: OPEN_LIST_PATH
- Changelog: CHANGELOG_PATH
- Docs map: DOCS_MAP_PATH
- Saved web pages: ARCHIVE_PATH

## Agents

- Subagents: MODEL, EFFORT
- Message voice for the `draft-message` skill: VOICE_FILE
```
