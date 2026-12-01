---
name: web-sources
description: Facts from the web, kept. Use before looking anything up on the web (search the pages already saved first) and every time you fetch a web page for a fact (save it the same session). Saves each page as text in one folder outside every repository (~/Documents/fetchedwebpages), shared by all sessions and projects, searchable later, never committed. Covers saving, searching, citing a saved page, and pages that need a browser.
---

# Web sources

Every web page you read for a fact is saved as text, so the next session reads the saved copy instead of the web, and a fact can be checked against what the page said that day.

Contents: [The folder](#the-folder) · [Before a lookup](#before-a-lookup) · [Save a page](#save-a-page) · [Cite it](#cite-it) · [Pages a script cannot read](#pages-a-script-cannot-read) · [Rules](#rules)

## The folder

All saved pages live in one folder, `~/Documents/fetchedwebpages/` (on Windows `%USERPROFILE%\Documents\fetchedwebpages\`):

```text
fetchedwebpages/
  README.md
  .gitignore            # "*": the folder is never committed
  <topic>/<YYYY-MM-DD>-<slug>.txt
```

The folder is outside every repository.
Every session and every project on the machine uses the same folder.
Set `FETCHED_WEB_PAGES` to use another folder.

Each file starts with a header, then the page as plain text:

```text
URL: https://docs.python.org/3/library/pathlib.html
Fetched: 2026-12-01 10:12 UTC
Topic: docs-style
Title: pathlib — Object-oriented filesystem paths
Status: 200
Used by: docs/writing-docs.md
```

## Before a lookup

Search the saved pages first:

```sh
node scripts/archive-source.mjs --search "pathlib exists"
```

It prints every saved page that holds all the words, newest first, and exits 4 when none does.
List one topic with `--list TOPIC`.
Read the saved page before you fetch the same page again.

## Save a page

Run the script in this skill's `scripts/` folder (Node 18 or newer, no dependencies):

```sh
node scripts/archive-source.mjs https://example.com/page --topic example --used-by docs/reference/example.md
```

It prints the file's path and a citation to paste.

| Exit | Meaning |
| --- | --- |
| 0 | Saved and readable. |
| 1 | Network error; nothing written. |
| 2 | Usage error. |
| 4 | The page needs a browser; the header-only file is written. |

A topic is lowercase letters, digits and dashes.
A re-fetch is a new dated file; a saved file is never edited.

## Cite it

A page that uses the fact cites the saved copy next to the URL:

```markdown
[https://example.com/page, read 2026-12-01, dump fetchedwebpages/example/2026-12-01-example-com-page.txt]
```

Write the path as plain text, not as a link: the folder is not in the repository.

## Pages a script cannot read

A page that renders only with JavaScript, or a bot check, exits 4.
Read it in a browser, then write what you read into the header-only file's topic folder as a new file in the same format.
A web search has no page: write its result by hand with `URL: web search "QUERY"` and `Status: -`.

## Rules

- Save every page you fetch for a fact, in the same session.
- Search the folder before a lookup.
- Never commit a saved page to a repository.
- Never put personal data from a page (a stranger's account numbers, e-mail addresses) into a repository page; cite the saved file by path.
- The request carries a plain client name (`archive-source/1`) and no personal data.
