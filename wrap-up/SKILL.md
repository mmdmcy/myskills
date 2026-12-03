---
name: wrap-up
description: Close a long coding-agent session (Claude Code, Codex or any other) without losing its context. Use when the user says wrap up, close this session, write things down, hand off, or wants to start a fresh conversation in this folder. Writes the handoff where the folder keeps its state, turns the user's corrections into rules for every agent (never into one agent's private memory), lists what is unpushed or waiting on the user, and makes sure the user's own plain words ("I'm home, do the handover") are enough to start the next one.
---

# Wrap up a session

The conversation is about to be closed. Everything the next session needs must be in files
by the end of this turn. Do only this; start no new work and ask no questions (state an
assumption instead).

## 1. Take stock, from the conversation itself

Write down, in this order:

- what the user asked, in order, and what was delivered and verified (say what was checked
  and what was not), each piece of work as a 5W+1H (step 5);
- decisions made, and who made them (the user, a colleague, you);
- what is unfinished, and the exact next step for each item;
- what waits on the user: drafts to send, pushes to approve, questions a colleague must answer,
  dates to chase;
- facts that live only in this conversation: names and who is who, numbers, dates, paths,
  account names, things the user told you that are in no file yet;
- corrections the user made to your work, each in one line, as a rule for next time.

Facts come with a source and a date (a mail, a document, a screen, the user's words). What you
inferred stays marked as inferred.

## 2. Check the state of the work

- **Double-check what was delivered, before writing anything down.** For each piece of work of
  the session, look at the real thing once more: the live page, the sent message in the sent
  folder, the file where it was put, the command's output on the system it is for. Compare it
  with what was asked, line by line. Fix what is wrong now; what cannot be checked is reported
  under "Done, not verified" with the reason. A build, a preview or your own memory of having
  done it is not a check.
- `git fetch -q; git status -sb; git log --oneline @{u}..` in every repository you touched.
  List uncommitted files and unpushed commits. Commit your own finished files and push them
  after you have double-checked and QA'd them, as the folder's rules allow (when the user has said pushing is fine after
  checks). Leave nothing unpushed only for want of the user's word.
- **No file left astray.** Every file the work used or made belongs in the project folder, in
  the place its conventions give it (a topic folder, dates in the names the way the folder writes
  them, old copies (`.bak`) in its place for old copies). Go through the conversation and collect them:
  attachments and downloads the user pointed to (`Downloads`), files received from other people,
  scripts and exports in your scratchpad that the next session needs (made generic: no
  scratchpad paths inside), `.bak` copies lying in the project root, folders named for a
  one-off date. Move what was the project's input (never delete it), copy what you made, fix
  any links that pointed to the old place, and list each file in the folder's file overview.
  A duplicate that is already in the project stays where it was and is named in the report,
  for the user to remove. After this the project root holds only what its conventions put
  there (2026-12-01: "since we used [the Excel] in my Downloads/ ... we should have it somewhere
  in the folder here ... wrap up is supposed to wrap things up not leave dirty laundry hanging").
- Nothing of yours left running: every background shell, monitor and subagent you started has
  ended or is stopped (a wait loop whose condition can no longer come true is killed).
- Anything you left in a half state (a draft open in Outlook, a service you changed, a file
  renamed): name it.

## 3. Write the handoff where the folder keeps its state

Follow the folder's `AGENTS.md` (a folder that still has only a `CLAUDE.md`: that file): a
logbook, a timeline, a project sheet, an open-items file, a "where things stand" section. Update
those. If the folder has no such place, keep one section `## Where things stand` with its date
in its `AGENTS.md` and overwrite it, or create `HANDOFF.md` when there is none. Open items go to the owner's one
open list, not into the handoff.

The handoff carries the same 5W+1H of each piece of work as the report (step 5).

The corrections from step 1 become one-line rules in the folder's `AGENTS.md`, so the next
session does not repeat the mistake. A new rules file is always `AGENTS.md`, the name every
coding agent reads. Keep the file's language and style.

- **A rule goes under its topic, never under the session's date.** Find the section the rule is
  about (mail, a supplier, a system, a location). A rule that is already there is sharpened in
  place, with the new date added; it is not written a second time. Never add a section named
  after a session ("rules from the session of ..."): a file that grows by a section per session
  is soon too long to be followed.
- **The rules file stays short.** When it passes about 200 lines, move the rules of one topic to
  a page of their own, named for the topic, and leave one line in `AGENTS.md` that says when to
  read it. The rules that are broken most often stay at the top.
- **The state of a topic is overwritten, its history is appended.** A topic that keeps changing
  (a supplier, a location, a project) has one page that says how things are now: who is who,
  what is decided and why, what waits on whom. Update that page in place. What happened and
  when goes to the log. Never add a new dated "where things stand" section above the old ones.
- **A day overview**, where the folder keeps one (its rules name the place): add this session's
  work to today's entry, one line per piece of work, with for whom and its state.

The user starts a new session with a plain sentence, never with a list of files to read
(2026-11-16, after a wrap-up ended with such a line to paste). So each open item names its
trigger the way the user will say it ("when the user says they are home with the laptop") and
links the one page with its steps, in a file every new session reads by itself (the open list
or the rules its agent loads at start).

A correction about a kind of work that has its own skill (a message or mail: `draft-message`;
code: `lean-engineering`) goes into that skill, in the same commit as the handoff, because the
skill is what the next session reads before doing that work on any machine. The folder's
`AGENTS.md` keeps only the folder-specific version (names, paths, house style).

If the folder lives on two machines without syncing and its rules say to copy, copy the changed
documents to the other machine (for example with the fleet tool's send command). Do not copy secrets.

## 4. Nothing in one agent's private memory

Everything from step 1 is in the shared files of step 3, where every agent and a human colleague
read it. Never write it only to one agent's own memory folder (an "auto memory" directory, a
tool's home folder such as `~/.claude` or `~/.codex`): nobody else sees it there. A correction
about how you work is a rule in the folder's `AGENTS.md` or in the skill that owns that work
(step 3), written for anyone.

## 5. Report

Reply with these headings and nothing else:

- **Done** (verified) and **Done, not verified**: each piece of work of the session as a
  5W+1H, one block per piece (a small fix after a delivery and a file tidy-up are pieces of
  their own):
  - **Who**: who asked, who did it, who approved or sent it;
  - **What**: the change and what was delivered;
  - **When**: date and time of each step (asked, made, put live, sent);
  - **Where**: files, systems, links, folders;
  - **Why**: the request, in the user's or requester's own words;
  - **How**: the method, what was tested and how, and what was not.

  Check each block against what was actually done before writing it (2026-12-01: "document
  the 5 W questions so why what where etc and the how too so 5W+1H in /wrap up").
- **Open** (with the next step each)
- **Waiting on you**
- **Where it is written** (file paths), and **Files put in place** (each file moved or copied into the project, from where to where, and any duplicate left for the user to remove)
- **Next time, just say:** for each next step, the few words the user will say to start it
  ("I'm home, do the handover"), checked: a new session reaches the right steps from those words
  alone, through what it loads at start. Never a line of files to paste.

Never say the session is wrapped up while a file in step 3 is unwritten.
