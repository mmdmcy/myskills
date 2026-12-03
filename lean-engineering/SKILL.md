---
name: lean-engineering
description: An engineering philosophy for designing, building, reviewing and refactoring any software (products, internal tools, client work). Use before planning a feature, when choosing between approaches or dependencies, when reviewing what was built, and before shipping. Fast, lean, KISS, Unix-style small parts that snap together like Lego, generic and reusable, secure by default, private, AI-neutral and documented in plain Markdown, built for the long term, a seamless developer experience.
---

# Lean engineering

Build things an enterprise could adopt and a single person can understand.
When a choice is unclear, pick the option that is smaller, simpler, safer and
more general, and say why in one sentence. Build for years, not for today:
prefer what stays cheap to run, change and remove later over what is quick
now, and fix a problem at its cause once rather than patching it again.

## The rules

1. **Keep it simple (KISS).** The simplest design that fully solves the real
   problem wins. No speculative options, layers or abstractions. Delete
   before you add. If it needs a long explanation, it is too complicated.

2. **Do one thing well (Unix).** Small parts with one job, plain text or
   JSON in and out, composable from a shell. Every feature is a CLI command
   first (`--format json`, `--dry-run`, `--yes`), then the same thing in the
   GUI. A person, a script and an AI agent use the same interface.

3. **Lego bricks (modular).** A small core plus modules you can switch off
   or remove without breaking the rest. A module owns its commands, checks,
   timers and pages; nothing reaches into another module's internals. No
   two parts do the same job: before adding an agent, daemon, token or
   protocol, check whether an existing one already covers it, and extend
   that instead. A list that decides something (what is rebuildable junk,
   which hosts are trusted) has one owner that the other parts ask; a miss
   that comes back is fixed there, never by one more name in a caller's
   own copy.

4. **Lean and fast.** Zero third-party dependencies wherever it can be
   done: the language's standard library and the operating system's proven
   tools first, a small well-specified part written in-house before a
   package. A third-party library only where writing it would be less safe
   (cryptography the standard library lacks): the most audited one, pinned,
   with the reason written down. Every dependency is a future stream of
   advisories and updates; a stack that needs fewer is chosen over one that
   needs more. No background
   process that does not earn its memory. Measure (RAM, CPU, disk, power,
   latency) instead of guessing, and write the numbers down. Contact an
   outside service only when a local fact says something changed (a new
   commit, a new file), never on a short fixed timer; keep its last answer.
   CI only where a failure costs someone (a product in production); a hobby
   project gets none, and a rewrite turns its old CI off instead of porting
   it.

5. **Generic, not personal.** Product code never contains one owner's
   machines, names, addresses, prices or paths. Those live in that owner's
   private config or fleet repository, which the product reads. Ask: would
   another company be able to use this unchanged?
   Reusable by design, without being asked: build what this project needs
   now, but shaped so another project could take it up later (its
   project-specific parts in a setting, not in the code; a shared home
   when one exists). Build only what is needed now: it is not rolled out
   to other projects until one needs it, and what does not fit another
   project stays where it is.

6. **Secure by default.** Least privilege; keys made on the device that
   uses them and never moved; no shared secret that unlocks everything;
   nothing listening publicly that does not have to; validate every input
   before it reaches a shell; never print secrets. Prefer one well-known,
   audited channel (SSH, WireGuard, OIDC) over a home-made one. Privacy
   hardening never turns off an update or security check: a version
   lookup is not telemetry, and without it nobody hears of a fix. Put a
   protection where the threat is: a gate a person must reach for every
   time, which does not stop the real threat, is friction, not security.

7. **Never destructive.** Changes add; a replaced file outside git (a
   system or settings file) is kept as `.bak-DATE`, while a file git tracks
   needs none, its commits are the copy; removals become commented-out or
   archived. Show the plan
   before changing anything, and make every step safe to run twice.

8. **Official and clean on every platform.** Use each platform's own,
   documented mechanism (systemd on Linux, launchd on macOS, Task Scheduler
   and OpenSSH Server on Windows, WSL's own settings). Keep Linux and
   Windows clearly apart: a command says which shell it runs in, and
   PowerShell is passed as plain text, on standard input or as a `.ps1`
   run with `-File`, never through nested quoting and never encoded
   (`-EncodedCommand`). An install goes through the platform's package
   manager (winget) or a visible script that checks the download's hash,
   never a hidden download-and-run. Encoding, nested execution and hidden
   downloads are what antivirus looks for in attacks, and they hide the
   script from whoever reads the command line.

9. **Seamless developer experience.** No silent caps, truncation or
   timeouts that ignore what was asked; errors say what happened and the
   exact next command. A page never ends in a dead end: a locked, empty or
   failed state shows its next step as a button or a command with a Copy
   button, and a person never needs to know an internal route. Names over addresses: nobody should need to know an
   SSH alias or an IP to reach their own device. If doing it by hand feels
   easier than using the tool, the tool is missing a feature: add it.
   A third-party tool that falls short (no Wayland, no post-quantum key
   exchange) is not a blocker to report: name the gap, and build it into
   the owner's own part that can carry it.

10. **Organized and documented.** One decision record per real decision
    (context, decision, consequences). The written state (handbook, runbook)
    is updated in the same change. Clear names, consistent idioms, code that
    reads like its surroundings. Everything is written down in plain
    Markdown in the repository (`AGENTS.md`, `README.md`, `docs/`), readable
    alike by a person and by any AI tool; nothing lives only in one agent's
    own memory, settings or folder. AI-neutral: no feature, check or safety
    rests on one AI tool's mechanism or permission system; such a tool's
    settings may help, never stand in for the product's own boundaries.

11. **Features, not one-offs.** A check or chore done by hand once (which
    versions run where, what an advisory touches, whether two devices
    match, what a network exposes, which skills an agent has) becomes a
    read-only command the same day and, where it should run on its own, an
    Attention item or a timer. Every version an advisory could name is one
    command away for every device, containers included; a vendor's "we were
    hit" is answered by running it, not by searching by hand. The fleet's
    own tools update themselves on a timer; a person is told, not asked,
    for routine builds. This is for checks that come back. A one-time job
    (one handover, one migration) stays a one-off script or note, or makes
    an existing command say more; it does not become a new command.

## Before building

- What problem, for whom, and what is the smallest thing that solves it?
- Does something we already have do this, or almost, even from the other
  side? Extend it, or make its output say more; never build a second part
  that compares the same things the other way round (such as a receiver's
  checklist that rebuilds what the receipt already judged).
- Write the answer down before building or briefing anyone: "extends X"
  or "searched for Y, nothing exists". The same before calling a finding
  new: check what the system already records.
- Is the request the best route to what the person wants? If a cheaper,
  safer or already-decided route exists, say so first, with a
  recommendation.
- Do what was asked, at its size: a request to change wording keeps the
  design, layout and colours; a redesign happens only when asked for in so
  many words. A brief to another agent says so too.
- Which module does it belong to, and can that module be switched off?
- Could another project use this later? Then shape it so it can, and
  still build only what this one needs now.
- What does it cost to run (memory, CPU, processes, network, money)?
- What is the attack surface, and who could misuse it?
- Is anything in it specific to one person or machine?

## Before shipping

- A change that replaces something running (a runtime, a library, a program
  a service runs) first lists what runs on the old version, then brings each
  onto the new one: a service restarted and checked, anything else named with
  a restart asked. An installer's exit 0 is not done: a program left on a
  removed folder crashes later, at the next shutdown (2026-11-17).
- Shipped means every device it was meant for runs it. Read the rollout's
  result per device, not its summary, and check the feature on a device of
  each system it is for. A gap you find or write down ("does not reach X
  yet", in a comment or a fix text) goes into the owner's open list the same
  day; a comment alone hides it.
- Tests never read the real machine either: their own HOME, fakes for installed
  programs and saved state.
- A feature built fast gets one deliberate review of its failure paths before
  it is called done.
- Tests for the logic, including refused inputs; the real path tried end to
  end (QA), not just compiled.
- A change that acts on another system (a scheduled task, a service, a
  setting on a Windows PC or a Mac) is run there for real before its first
  release, not only validated: the exact script, under a throwaway name,
  its result read back from the system itself rather than the script's own
  "ok", then removed. Fixes found that way ship together in one release.
- Tests never reach the real world: a desktop notification, a phone push,
  a network call or a device goes through a variable the test replaces,
  and a test's or a try-out's server (tmux, a database, a container) is
  its own, on its own socket, never the one the person works in.
- CLI and GUI both done, `--format json` works, help text and examples.
- Measured footprint where it runs all the time.
- Docs and decision record updated; nothing personal in product code.
- Commits as the owner, without AI attribution lines, and written in the
  owner's own voice: a commit never names or quotes the owner as if someone
  else did the work.

## Reviewing what exists

Look for: two parts doing the same job, features nobody uses, background
processes that could be on demand, shared secrets, hand-made protocols
where a standard one exists, owner-specific data in product code, silent
limits, and places where using the tool is harder than doing it by hand.
Report findings ranked by impact, with the smallest fix for each.
