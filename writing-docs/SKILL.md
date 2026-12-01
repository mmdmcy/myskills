---
name: writing-docs
description: How to write documentation so it reads like the docs of Python, Go, Rust, Ruby, Rails, cppreference, the GNU C Library, C#, Bash, POSIX, the Linux man pages, the Linux kernel and Apple. Use before writing or rewriting any doc page, README, runbook, reference page, study or decision record, and before reviewing docs. Covers the kinds of page, voice, no people and no story, dates and versions, reasons, shape, terms, a decision-record template and a before/after example, each rule with its source.
---

# Writing docs

Contents: [Kinds of page](#kinds-of-page) · [Voice](#voice) · [No people, no story](#no-people-no-story) · [Dates and versions](#dates-and-versions) · [Reasons](#reasons) · [Coverage](#coverage) · [Shape](#shape) · [Terms and examples](#terms-and-examples) · [Decision record template](#decision-record-template) · [Before and after](#before-and-after) · [Sources](#sources)

This skill sets the style for every documentation page: README, guides, reference, explanations and decision records.
The examples come from lmice, a fleet tool; use your own project's names in their place.
It follows the doc sets of Python, Go, Rust, Ruby, Rails, C++, the GNU C Library, C#, Bash, POSIX, the Linux man pages, the Linux kernel and Apple, and the style guides behind them.
Each rule names its source; the keys are listed in [Sources](#sources).

## Kinds of page

Every page is one kind. A page that mixes kinds splits into two pages that link to each other. C#'s documentation home sorts its pages the same way. [dx], [dx-ref], [dx-how], [dx-tut], [dx-exp], [cs-tour]

| Kind | Answers | Contains | Example title |
| --- | --- | --- | --- |
| Tutorial | "Teach me." | One path from a clean start to a working result. Every step, its command and the output to expect. No options, no alternatives, little explanation. | Set up your first fleet |
| How-to guide | "How do I ...?" | Numbered steps toward one goal, for a reader who knows the basics. Links to reference for options. | Add a device to the fleet |
| Reference | "What exactly is ...?" | Facts only: commands, flags, keys, exit codes, files, limits. The same layout on every page, ordered like the code. | `lmice fleet apply` |
| Explanation | "Why is it like this?" | Background, design, trade-offs, alternatives. No steps. | About the data boundary |
| Decision record | "Why was this chosen?" | One decision: context, decision, consequences. Short. | 0132 Go as the front door |

Reference pages share one skeleton, like a man page or a cppreference page: Synopsis, Description, Options, Exit status, Files, Examples, See also. Each entry states facts: what it is, its values, its default. [man-pages], [cpp], [posix-test], [ls], [kernel], [bash], [glibc], [cs-using]

## Voice

- Address the reader as "you". In steps, use the imperative: "Run `lmice guide`." [g-person], [go-tut]
- Make the software, a command or a file the subject when it acts: "lmice reads the fleet file", "`fleet apply` writes a `.bak-DATE` copy". [g-voice], [pkg-exec], [rust-std], [apple]
- Use active voice. Use passive only when the actor does not matter: "The file is saved." [g-voice]
- Use the present tense for how things work: "lmice returns exit 3", not "lmice will return" or "lmice returned". [g-tense], [rails-api]
- Write simple, declarative sentences. One idea per sentence. Get to the point, then stop. [rails-api], [ms-tips], [ms-scan]
- Lead with what matters most: the first sentence of a page or section says what it is or does. [ms-tips], [go-comment]
- Start a reference entry with its subject: "`exists` checks whether ...", "Package exec runs external commands." [go-comment], [cpp], [pkg-exec]

## No people, no story

- Docs describe the software, not who wrote or approved it. No "the owner decided", "accepted by", "the agent judged", "he asked". Man pages discourage even an AUTHORS section. [man-pages], [nygard]
- No quotes of anyone. No account of a session, a conversation or how a page came to be.
- Authorship and approval live in version control and in a record's Status line, nowhere else.

## Dates and versions

- Describe the current behaviour. Drop "now", "new", "currently", "as of", "no longer", "will soon". [g-timeless]
- Write a date or release only where it is the fact: a record's Date and Status lines, a release note, a measurement ("118 s, measured 2026-11-28"). [g-timeless], [nygard]
- Mark when something appeared or changed with one short line at the entry, as Python does ("Added in 2026.11.30."), never inside the sentence that describes it. [py-pathlib], [cpp]
- Put a page's history in one "History" section at the end. Keep it to what a reader needs to use the current version. [man-pages]
- A whole page that is out of date gets one note at the top, as Effective Go does, not dated asides throughout. [eff-go]

## Reasons

- A how-to or reference page says what to do and what happens. The reason goes in an explanation page or a decision record, and the page links to it. [dx-ref], [dx-how]
- When a reason belongs on the page, give it one short "Why" section, not a clause in every sentence. [dx-exp]

## Coverage

Every feature or product answers six questions, each on the page that owns it, so a newcomer finds all six from the project's index:

| Question | Where it is answered |
| --- | --- |
| What it is and does | Its README or reference page, first sentence. |
| Why it exists, and why this way | A decision record (context, alternatives) or an explanation page. |
| When: its state, dates, measurements | A state table in its README; dates on records and measurements; the changelog. |
| Where its parts live | A path table in its README; the project index links the README. |
| How to use, build and check it | A how-to page with the commands. |
| Who | Version control and the records' Status lines only, never the page text (see [No people, no story](#no-people-no-story)). |

Check the six before calling a feature done; a missing answer is a gap to fix the same day.

## Shape

- Short paragraphs, three to seven lines. One sentence per line in the source, so a diff shows the sentence that changed. [ms-scan], [man-pages]
- Use a list for parallel items, a numbered list for steps in order, a table for items with the same fields. Do not chain clauses with semicolons. [ms-scan], [man-pages]
- Use a code block for every command, then its output in its own block or the same one. Introduce each block with a sentence that ends in a colon. [g-code], [rust-book], [py-tut], [rails-gs]
- Headings: sentence case, no period. A task heading starts with a verb ("Add a device"); a concept heading is a noun phrase ("Data boundary"). No "-ing" first word. [g-head], [ms-tips]
- One topic per page, as long as the topic needs: split by subject, never by length. Python's `pathlib` page runs 2,356 lines, Effective Go 3,278, Apple's launchd chapter 1,158; a Rust function's page runs 51. A line cap cuts the details a reader came for. [py-pathlib], [eff-go], [apple], [rust-std]
- A page longer than one screen of headings gets a contents line. [ms-scan], [nygard]

## Terms and examples

- Use one word for one thing, as defined in the project's glossary. Add a term there before you use it on a second page. [rails-api]
- Spell names as their projects do: systemd, launchd, PowerShell, OpenSSH. [rails-api]
- Examples use neutral names: `laptop`, `server`, `box.example`, `192.0.2.10`. Never a real device, address, account or person. [ruby-file], [g-code]
- Placeholders are upper case: `lmice fleet exec DEVICE -- COMMAND`. [g-code]

## Decision record template

A record is one or two pages, written for a reader who joins later. It describes one decision. A record that is reversed stays, marked superseded. [nygard]

```markdown
# NNNN Short noun phrase

Date: YYYY-MM-DD
Status: Proposed | Accepted | Superseded by NNNN

## Context

The forces at play, as facts: what exists, what it costs, what was measured.
No opinions and no people.

## Decision

What the software does, in full sentences, present tense, active voice.
"lmice reads ...", "A command Go does not have passes to ...".

## Consequences

What follows, good and bad: what gets easier, what gets harder, what to watch.

## Alternatives considered

Each option in one line, with the reason it lost.
```

## Before and after

Before, from the Decision section of record 0132:

> Accepted by the owner on 2026-11-29: the Rust parts of lmice the agent judges useful are rewritten in Go, with a plan where the work is not yet thought through. This followed measuring that a one-file Rust change rebuilds in 118 s on the 4-core server against 9 to 10 s in Go, and in place of buying a faster server (decided 2026-11-29: optimise what exists rather than upgrade the hardware).

After, split over the sections where each fact belongs:

> **Decision.** Go is the `lmice` that every device runs first. A command Go does not have passes to the Rust binary, with its arguments unchanged and its exit code returned. A Rust part moves to Go when it next needs real work. New code is written in Go.
>
> **Context.** A one-file change rebuilds in 118 s in Rust and in 9 to 10 s in Go on a 4-core build server (measured 2026-11-28).
>
> **Alternatives considered.** A faster build server: it shortens the wait but keeps two programs to change for every setting.
>
> **Status line.** `Accepted 2026-11-29`

The after version has no people, one date per fact, and one idea per sentence.

## Sources

Every page below was read on 2026-12-01; the dump is in `~/Documents/fetchedwebpages/docs-style/` under the name shown, each prefixed `2026-12-01-`.

| Key | Doc set, page | Dump |
| --- | --- | --- |
| py-pathlib | Python, pathlib (reference) | `docs-python-org-3-library-pathlib-html.txt` |
| py-tut | Python, tutorial ch. 4 | `docs-python-org-3-tutorial-controlflow-html.txt` |
| eff-go | Go, Effective Go | `go-dev-doc-effective-go.txt` |
| go-comment | Go, Go Doc Comments | `go-dev-doc-comment.txt` |
| pkg-exec | Go, package os/exec | `pkg-go-dev-os-exec.txt` |
| go-tut | Go, Get started tutorial | `go-dev-doc-tutorial-getting-started.txt` |
| rust-book | Rust Book, ch. 9.2 | `doc-rust-lang-org-book-ch09-02-recoverable-errors-with-result-html.txt` |
| rust-std | Rust std, fs::read_to_string | `doc-rust-lang-org-std-fs-fn-read-to-string-html.txt` |
| ruby-file | Ruby, class File | `docs-ruby-lang-org-en-master-file-html.txt` |
| rails-gs | Rails Guides, Getting Started | `guides-rubyonrails-org-getting-started-html.txt` |
| rails-api | Rails Guides, API Documentation Guidelines | `guides-rubyonrails-org-api-documentation-guidelines-html.txt` |
| cpp | cppreference, std::filesystem::exists | `en-cppreference-com-w-cpp-filesystem-exists.txt` |
| glibc | GNU C Library, Opening and Closing Files | `sourceware-org-glibc-manual-latest-html-node-opening-and-closing-files-html.txt` |
| cs-using | C#, using statement (reference) | `learn-microsoft-com-en-us-dotnet-csharp-language-reference-statements-using.txt` |
| cs-tour | C#, documentation home | `learn-microsoft-com-en-us-dotnet-csharp-tour-of-csharp.txt` |
| bash | GNU Bash manual, 6.4 Conditional Expressions | `gnu-org-software-bash-manual-html-node-bash-conditional-expressions-html.txt` |
| posix-test | POSIX, test utility | `pubs-opengroup-org-onlinepubs-9799919799-utilities-test-html.txt` |
| ls | man7.org, ls(1) | `man7-org-linux-man-pages-man1-ls-1-html.txt` |
| man-pages | man7.org, man-pages(7) | `man7-org-linux-man-pages-man7-man-pages-7-html.txt` |
| kernel | Linux kernel, admin-guide sysctl/vm | `docs-kernel-org-admin-guide-sysctl-vm-html.txt` |
| apple | Apple, Creating Launch Daemons and Agents | `developer-apple-com-library-archive-documentation-macosx-conceptual-bpsystemstar.txt` |
| g-voice, g-tense, g-person, g-head, g-code, g-timeless | Google developer documentation style guide | `developers-google-com-style-{voice,tense,person,headings,code-samples,timeless-documentation}.txt` |
| ms-tips, ms-scan | Microsoft Writing Style Guide | `learn-microsoft-com-en-us-style-guide-{top-10-tips-style-voice,scannable-content}.txt` |
| dx, dx-tut, dx-how, dx-ref, dx-exp | Diátaxis | `diataxis-fr{,-tutorials,-how-to-guides,-reference,-explanation}.txt` |
| nygard | Michael Nygard, Documenting Architecture Decisions | `cognitect-com-blog-2011-11-15-documenting-architecture-decisions.txt` |