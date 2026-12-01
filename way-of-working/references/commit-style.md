# Commit style

Every commit follows these rules.
They were measured from a kernel-style developer's 496 public commits and adapted.

1. Subject: `area: what changed`.
   The area is the directory, package or command touched (`toml:`, `fleet rename:`, `docs:`); `all:` for the whole repository.
2. At most 50 characters, about 35 usually.
   When it does not fit, split the commit or move the detail to the body.
3. After the colon: imperative and capitalised (`Fix`, `Add`, `Use`, `Don't`), or a plain fact (`Host keys follow a rename`).
   No trailing period, no second colon, no quotes.
4. One change per commit; `+` joins a small second part.
5. Short words are fine: rm, init, calc, w/, s/old/new/ for a rename.
6. Add a body only when the diff does not show the why: a blank line, plain sentences wrapped at 72, what was wrong, how it was found, and what is still open as a `- ` list.
7. The body says why in the author's own voice.
   A commit never names or quotes the owner: the commits are the owner's own work.
   The owner's words go in the owner's rules file and the changelog.
8. Say a guess as a guess (`Fix x?`, or "I think" in the body); own a mistake in one line.
9. No issue numbers, no emoji, no AI name and no Co-Authored-By: the owner is the only author.
10. No `Signed-off-by:` unless the repository asks for it: it adds the owner's address to every commit.
11. Dry humour is fine; leave out swearing.

## Why

`git log --oneline` reads as a short list of changes.
The story behind a change lives in the body, where `git log` shows it.
