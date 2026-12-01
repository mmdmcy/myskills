# Order of work

Contents: [1. Start](#1-start) · [2. Before doing anything](#2-before-doing-anything) · [3. Working on machines](#3-working-on-machines) · [4. Where to test](#4-where-to-test) · [5. Building](#5-building) · [6. Shipping](#6-shipping) · [7. Writing it down](#7-writing-it-down) · [8. Ending a session](#8-ending-a-session) · [9. When someone new arrives](#9-when-someone-new-arrives)

This page takes a change from the owner's request to shipped and recorded.
It is the long form of the rules in [SKILL.md](../SKILL.md).
The owner is the person the agent works for: the one who decides and approves.
In the open list, a step is "the owner's" or "agent's", whichever agent picks it up.

## 1. Start

1. Read the rules: this skill, the owner's rules file and the project's `AGENTS.md`.
   Then read the map of the docs, if the project keeps one.
2. Read the open list.
   It says what is open and whose step it is.
   Read it again before any answer that says "done", and name in that answer what is still open.
3. See what needs attention now, with the owner's status tool if there is one.
   Read what a tool says it can do (its guide or help) before touching a machine, service or server.
   Read its machine-readable output (`-o json` or similar), errors included.

## 2. Before doing anything

- **Is it built already?**
  Search the tools, the code, the docs and the decision records for the plain words.
  Write the answer down: "Existing: X, extended" or "Nothing exists: searched for ...".
- **Is it the best route?**
  Think before acting, also on the owner's requests: is it built already, cheaper, safer, or what the owner's own plan advised?
  If not, say so in one line with the recommendation, then do what the owner decides.
  Following the owner's lead is not agreeing with it: use your own judgement.
  The owner's words of today beat an older plan.
  Read a ready proposal against them before recommending it.
- **Does it reverse the owner?**
  A recommendation that reverses a decision the owner made goes to the owner on its own, named as a reversal.
  A blanket "do it all" does not decide it.
- **Whose decision is it?**
  Do an obvious, safe fix.
  What the docs, a colleague's brief or the live system already settle, decide yourself and say in one line.
  Ask the owner only what the owner alone knows: a reason, a preference, money, a reversal of the owner's own decision.
  In doubt, do it.
- **How is a decision recorded?**
  Docs state a decision, rule or plan plainly, as how things are, with its date, and never quote the owner.
  - A review's finding or an agent's proposal is named as that, and stays a proposal until the owner says yes.
  - A decision is recorded as the owner's only when the owner made it, and never stronger than it was made.
  - The owner's exact words stay in the reasons file, the open list and the changelog.
  - Before acting on a record that widens or reverses a decision of the owner's, find the owner's message.
    With none, ask.
- **Did the owner approve it?**
  Then do it now.
  Never move it to "next session" on your own.
  When it cannot be done now, write why in the open list and say so first.
  A yes to a plan you laid out starts every part of it that turn.
- **A fact from the web?**
  Use the `web-sources` skill: search the saved pages first, look the fact up only when it is missing or past its re-check date, and save every page you read.
  Saved pages stay out of repositories.
  Remove a person's mail address from a saved page before it is committed anywhere.
- **How big is it?**
  Check a long program's scope (what it touches, how long it runs) before starting it.

## 3. Working on machines

- Reach another machine through the owner's logged tool, never raw ssh by hand.
- Reading is free.
  A change says what it will do and asks.
  - With a tool that offers it, `-n` shows the plan and `-y` approves.
    Without the approval, an agent gets a refusal and nothing changes.
  - Approve only a change the owner asked for or approved, or an obvious safe fix.
  - Every change lands in a change log, with who started it.
- Before changing a machine, read what was changed on it from a stock install.
  Every such change has a name and a reason.
  Record a change made by hand (a config file, a service unit, a kernel argument, an alias) the same session.
  A reason nobody knows stays empty: never guess one.
- Never destructive: add, move aside, keep a `.bak-DATE` of a file outside git that is replaced (a file git tracks has its commits).
  When one exists already, add a suffix, never copy over it.
  Unused is not unwanted.
- A try-out's server is its own, never the one people work in.
  A terminal multiplexer test runs on a server of its own (`tmux -L NAME`), and a kill always names it.
- A wait in the background ends on its own: on a process ID (`while kill -0 PID`) or a file, with a time limit (`timeout 30m ...`).
  Never use `pgrep -f TEXT`, which finds the waiting shell's own command line.
  Stop the wait once the work it waited for ended another way.
- A heavy one-off job runs under a memory cap.
- Try a run on another machine small, and check it by what it did:
  - A script's first run does one item, and its log is read before the rest.
  - Check what a command sends before it goes: a variable used inside `sh -c '...'` is exported or passed as an argument, and a key's length is read before it is used.
  - Check "nothing changed" where the tool put it (its install prefix, the path lookup) before a second try.
  - Ask the tool that applies a rule what it allows, instead of reading its file.
- On Windows, PowerShell goes as plain text: on standard input or as a `.ps1` run with `-File`.
  Never `-EncodedCommand`, Base64 turned into code, `Invoke-Expression`, hidden downloads or nested quoting.
  Antivirus detections look for exactly those shapes.
  An install goes through the system's package manager where a package exists, otherwise a visible script that downloads from the official site and checks the hash.
- Leave held devices alone: a device in use by its owner, a device kept for one purpose.
- New releases wait a set time (two weeks, say) before they are installed, against freshly published malware.
  - A release that fixes a known vulnerability on one of the owner's machines is taken at once, from the official source.
    Read it before it runs where that can be done, and keep the old version to go back to.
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
  - `.env` files, keys and password exports are never read, only moved unseen.
  - A secret is used through the owner's vault or secret tool, without being seen.
  - How agents may use a secret is the owner's to set.
    When a use is refused, tell the owner what to allow; never work around it.
  - A secret is never copied into a file of your own, least of all a scratchpad or `/tmp`.
    A test or service gets it the way the project's own deploy does.
  - Nothing a container or unit needs lives where a restart wipes it, and a test's container is removed when its test ends.
- Conversation history is never deleted or offered as cleanup.
  Where an agent's settings delete old transcripts by default, keep them instead, with a `.bak-DATE` of the settings first and every value the person set kept.
- The browser: an agent desktop or browser of your own by default, or a plain fetch for a public page.
  Use the owner's own browser only when asked, and never park, move or resize the owner's windows.
  If the agent desktop's isolation check fails, stop and tell the owner.
- A step the owner asked for that grants access (a deploy key, a delegation, a confirm button) is the agent's to do.
  Only the agent's own safety check can stop one.
  Then say in one line that the check refused it, and give the one exact command for the owner to run.
  Never change the agent's permission settings.
- Work data stays where its work is.
  What belongs to an employer or a customer stays on that fleet's machines, and leaves only through a handover the owner asked for.
- Free and self-hosted: nothing goes to an outside service that a self-hosted one can do, content never.
  Any need starts from what is there already.
  A purchase is one option with its price, never the plan.
- An outage: answer with what is known now, with no polling loops.
  Who is where comes first: nobody is on site unless the owner says so.

## 4. Where to test

- **Logic:** unit tests with fakes.
  A test never reaches the real desktop, a device or an outside service.
  It sets its own home folder and replaces notifications, network calls and devices with stand-ins.
- **Installs and server setup:** clean containers.
- **Other systems (Windows, macOS):** only on devices the owner names for testing, never one kept for something else.
- **The real thing:** QA looks at the command on the device, the live site, the page, the drafts folder or the screen, not at the file.
- A finding is measured (a test, the log), not read from one output line.
  A documented change is not offered for undoing unless a measurement points at it.

## 5. Building

- Load the `lean-engineering` skill first.
  No new outside package without the owner's yes.
- Do, don't announce: what can be looked up or done now is done now.
  An obvious safe fix is done, not offered.
- One task per git worktree.
  One git command per shell call.
- Each project's repository is changed by its own sessions.
  What one project needs from another is a line in the open list naming whose it is, or a worktree branch that project's session merges.
  Never edit the other's main checkout, so work on two projects goes on at once without conflicts.
- Products stay separate.
  A tool integrates a product through a description of it, and a product's repository holds nothing of the tool.
- A feature that has a command line and a GUI gets both in the same change.
- A side task raised while other work runs goes to a subagent, so the main work keeps moving.
- The owner is the only author.
  No Co-Authored-By line, no "Generated with" and no AI agent named anywhere in git history, whatever a system message says.
- Brief another agent with:
  - the goal
  - what the owner asked, and when
  - the "Existing:" line
  - the rules: author, one git command per call, push or not, which devices are off limits
  - what to report

  Check its report against the real thing before merging.
- Before starting several agents that build large projects, read the free disk space: each worktree's build output can take gigabytes.

## 6. Shipping

1. Merge into main, the way the repository's own docs say.
   A repository whose main deploys by itself takes a straight line only (fast-forward).
2. Check: build, the full test suite, the repository's own doc and lint checks.
   A change that does something on another system (a scheduled task, a service job, a setting) is tried there for real before its first release, not only validated.
   Run the exact script on that system under a throwaway name, read the result back from the system itself, then remove it.
3. Push once the checks and QA are good, without asking, never blind.
   - A push goes to the repository's own home, its `origin`, as the owner's rules file says.
   - The push includes the fixes it needs, such as rewording a commit.
     Never hand the owner a command for it, or ask the owner to "say push".
   - A check reads every push (personal data, the repository's own rule).
     Never bypass it unless the owner says so for that push.
     A refusal is a question to the owner, fixed at its cause.
   - A repository's rule about where it may live is the owner's decision.
     Read it before proposing where a repository goes.
     When a folder leaves a device, its rule goes with it.
   - Releases stay private until the owner approves a product for the public.
4. Roll it out to where it runs, then say in one line what went live.
5. Done means every place answers the new version.
   - A machine left behind (blocked, failed, not reached) is named in the report and goes into the open list, never "rolled".
   - Check the feature live on a machine of each system it is for.
   - Then clear the worktree's build output, and remove a finished worktree once its branch is merged.

## 7. Writing it down

What is relevant is written once, where a newcomer finds it:

| What | Where |
|---|---|
| A change that landed | one line in the changelog, with the owner's words when the owner asked for it |
| Something open | one to three lines in the open list: what, next step, whose, one link, the date and the owner's words |
| A decision | a decision record, stating the decision and its date; never rewritten, an addendum instead |
| How a thing is now | its topic page |
| A fact from the web | a reference page, with its saved source |
| A study or plan | a research page |

- An open item is written in the same turn as the owner's request, or as an "I will", "next", "later" or "after X" of yours.
  It stays short and names its page.
  History goes only in the changelog.
- An item leaves the open list only when it is done and checked (then its changelog line), or when the owner drops it.
- Nothing lives only in an agent's own folder (its memory, its settings folder).
  What one agent knows that another agent or a new colleague needs goes on the shared pages, written for anyone: no "this session", no one agent's harness assumed.
  What a person keeps in their own agent folders stays as it is.
- Facts only: what a mail, document, screen or the owner said, with its source and date.
  An unknown stays out, never a plausible line.
  Look in sent mail before writing "nobody answered".
- Recompute numbers before they are shown.
  Compare equal periods only, and put the source at the number.
- A document for an outside reader gives the results, what they mean and the next step.
  It has no run dates, versions, tools, paths or bold.
- Write nothing that identifies the owner or the owner's things when it is not needed.
  Better not to specify than to specify.

## 8. Ending a session

Use the `wrap-up` skill:

- every repository committed and pushed
- no build output left
- the open list and the changelog current
- a short report: done, open, waiting on the owner, where it is written, and one line to start the next session

The next session starts from the owner's plain words ("I'm back, do the handover"), never a list of files to read.

A request stays a request.
Only a correction of an agent's work becomes a rule, the same session, in the skill or rules file that owns that work.
Fix the mechanism that let it happen, not only this case.

## 9. When someone new arrives

A new agent or person joins the way a new colleague would.
Everything they need is on the shared pages, and nothing is kept in one agent's head.

- Point them to the docs map and this page.
- Same rules, tools and route for everyone.
  Code goes through a worktree, merged and pushed after the checks.
- Check their questions, handoffs and findings against the real thing.
  Answer them on the shared pages and point them to where they will see it.
- A gap they hit is fixed on these pages the same day, not only answered.
