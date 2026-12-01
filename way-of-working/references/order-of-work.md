# Order of work

Contents: [1. Start](#1-start) · [2. Before doing anything](#2-before-doing-anything) · [3. Working on machines](#3-working-on-machines) · [4. Where to test](#4-where-to-test) · [5. Building](#5-building) · [6. Shipping](#6-shipping) · [7. Writing it down](#7-writing-it-down) · [8. Ending a session](#8-ending-a-session) · [9. When someone new arrives](#9-when-someone-new-arrives)

This page takes a change from the owner's request to shipped and recorded, in order.
The rules themselves are in [SKILL.md](../SKILL.md) and are not repeated here: each step names only what it adds to them.
The owner is the person the agent works for: the one who decides and approves.
In the open list, a step is "the owner's" or "agent's", whichever agent picks it up.

## 1. Start

1. After the rules and the open list, read the map of the docs, if the project keeps one.
2. See what needs attention now, with the owner's status tool if there is one.
3. Read what a tool says it can do (its guide or help) before touching a machine, service or server.
   Read its machine-readable output (`-o json` or similar), errors included.

## 2. Before doing anything

- **Is it built already?**
  Write the answer down for the commit: "Existing: X, extended" or "Nothing exists: searched for ...".
- **Is it the best route?**
  Following the owner's lead is not agreeing with it: use your own judgement, also on the owner's requests and on what the owner's own plan advised.
  Read a ready proposal against the owner's words of today before recommending it.
- **Does it reverse the owner?**
  A blanket "do it all" does not decide a reversal.
- **Whose decision is it?**
  What a colleague's brief or the live system settles is decided like what the docs settle.
  An obvious, safe fix is done, not offered.
- **How is a decision recorded?**
  A review's finding or an agent's proposal is named as that.
  When no message of the owner's backs a record that widens or reverses the owner's decision, ask.
- **Did the owner approve it?**
  Never move approved work to "next session" on your own.
- **How big is it?**
  Check a long program's scope (what it touches, how long it runs) before starting it.

## 3. Working on machines

- Without the approval, an agent gets a refusal and nothing changes.
  Every change lands in a change log, with who started it.
- Every change from a stock install (a config file, a service unit, a kernel argument, an alias) has a name and a reason.
- A try-out's server is its own, never the one people work in.
- A wait in the background waits on a process ID (`while kill -0 PID`) or a file, under a time limit (`timeout 30m ...`).
  `pgrep -f TEXT` finds the waiting shell's own command line.
  Stop the wait once the work it waited for ended another way.
- Try a run on another machine small, and check it by what it did:
  - A script's first run does one item, and its log is read before the rest.
  - Check what a command sends before it goes: a variable used inside `sh -c '...'` is exported or passed as an argument, and a key's length is read before it is used.
  - Check "nothing changed" where the tool put it (its install prefix, the path lookup) before a second try.
  - Ask the tool that applies a rule what it allows, instead of reading its file.
- On Windows, PowerShell goes as plain text: on standard input or as a `.ps1` run with `-File`.
  Never `-EncodedCommand`, Base64 turned into code, `Invoke-Expression`, hidden downloads or nested quoting.
  Antivirus detections look for exactly those shapes.
  An install goes through the system's package manager where a package exists, otherwise a visible script that downloads from the official site and checks the hash.
- A release that fixes a known vulnerability is read before it runs where that can be done, and the old version is kept to go back to.
  - Between a known vulnerability and a possible supply chain attack, fixing the vulnerability comes first.
  - Without an official fixed release, a service gets a build of its own with only the fix added, until upstream ships it.
- An update is done when what runs uses it, not when the installer says 0.
  1. Before a shared runtime or library is replaced, list the programs running on the old version.
  2. After it, restart a service among them on the new one and check it.
  3. Name any other program that needs a restart.

  Never leave a program running on a folder the update removed.
- A device that is off is off by the owner's choice.
  It is never a problem to raise, and what it missed is done when it is next on.
- Secrets:
  - How agents may use a secret is the owner's to set.
    When a use is refused, tell the owner what to allow; never work around it.
  - A test or service gets a secret the way the project's own deploy does.
- Where an agent's settings delete old transcripts by default, keep them instead, with a `.bak-DATE` of the settings first and every value the person set kept.
- A plain fetch is enough for a public page; an agent desktop or browser of your own for the rest.
- A step the owner asked for that grants access (a deploy key, a delegation, a confirm button) is the agent's to do.
  Only the agent's own safety check can stop one.
  Then say in one line that the check refused it, and give the one exact command for the owner to run.
- Nothing goes to an outside service that a self-hosted one can do, content never.
  Any need starts from what is there already.
- An outage: answer with what is known now, with no polling loops.
  Who is where comes first: nobody is on site unless the owner says so.

## 4. Where to test

- **Logic:** unit tests with fakes.
  A test never reaches the real desktop, a device or an outside service.
  It sets its own home folder and replaces notifications, network calls and devices with stand-ins.
- **Installs and server setup:** clean containers.
- **Other systems (Windows, macOS):** a real machine of that system.
- **The real thing:** QA looks at the command on the device, the live site, the page, the drafts folder or the screen, not at the file.
- A finding rests on a test or the log, not on one output line.

## 5. Building

- No new outside package without the owner's yes.
- A feature that has a command line and a GUI gets both in the same change.
- A brief for another agent carries the "Existing:" line too.
- Before starting several agents that build large projects, read the free disk space: each worktree's build output can take gigabytes.

## 6. Shipping

1. Merge into main, the way the repository's own docs say.
   A repository whose main deploys by itself takes a straight line only (fast-forward).
2. Check: build, the full test suite, the repository's own doc and lint checks.
   A change that does something on another system (a scheduled task, a service job, a setting) is tried there for real before its first release, not only validated.
   Run the exact script on that system under a throwaway name, read the result back from the system itself, then remove it.
   A hook, check or script installed on several machines runs once on each of them: their tools differ.
3. Push once the checks and QA are good, never blind.
   - The push includes the fixes it needs, such as rewording a commit.
     Never hand the owner a command for it, or ask the owner to "say push".
   - A check reads every push (personal data, the repository's own rule).
   - A repository's rule about where it may live is the owner's decision.
     Read it before proposing where a repository goes.
     When a folder leaves a device, its rule goes with it.
4. Roll it out to where it runs.
5. Done means every place answers the new version.
   - A machine left behind (blocked, failed, not reached) is named in the report and goes into the open list, never "rolled".
   - Check the feature live on a machine of each system it is for.
   - Then clear the worktree's build output.

## 7. Writing it down

The shape of each record:

| What | Shape |
|---|---|
| A change that landed | one line in the changelog, with the owner's words when the owner asked for it |
| Something open | one to three lines: what, next step, whose, one link, the date and the owner's words; history only in the changelog |
| A decision | a decision record, stating the decision and its date; never rewritten, an addendum instead |
| How a thing is now | its topic page |
| A fact from the web | a reference page, with its saved source |
| A study or plan | a research page |

- A shared page is written for anyone: no "this session", no one agent's harness assumed.
  What a person keeps in their own agent folders stays as it is.

## 8. Ending a session

The `wrap-up` skill leaves:

- every repository committed and pushed
- no build output left
- the open list and the changelog current
- a short report: done, open, waiting on the owner, where it is written, and one line to start the next session

The next session starts from the owner's plain words ("I'm back, do the handover"), never a list of files to read.

A request stays a request: only a correction of an agent's work becomes a rule.

## 9. When someone new arrives

A new agent or person joins the way a new colleague would.
Everything they need is on the shared pages, and nothing is kept in one agent's head.

- Point them to the docs map and this page.
- Same rules, tools and route for everyone.
  Code goes through a worktree, merged and pushed after the checks.
- Check their questions, handoffs and findings against the real thing.
  Answer them on the shared pages and point them to where they will see it.
