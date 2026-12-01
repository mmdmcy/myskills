#!/usr/bin/env node
// Source archive (the web-sources skill): saves a web page an agent read for a fact as a text dump
// in one folder for every repository and session, outside any git
// repository: ~/Documents/fetchedwebpages/<topic>/<YYYY-MM-DD>-<slug>.txt
// (FETCHED_WEB_PAGES or --root DIR names another folder). Pages are never
// committed: a reference page cites the dump by its path in that folder.
// Each dump starts with a header block (URL, Fetched, Topic, Title, Status,
// Used by), then the page as plain text: headings and links kept as Markdown,
// scripts, styles and navigation dropped, cut at 400 KB with a note. A page
// that is not text (a PDF, an image) or that renders only with JavaScript
// keeps the header and `Body: not readable without a browser`. A dump is never
// edited: a re-fetch is a new dated file.
//
// Usage:
//   node archive-source.mjs <url> --topic <topic> [--used-by <page>]
//        [--slug <slug>] [--root <dir>] [--format text|json]
//   node archive-source.mjs --list <topic> [--root <dir>] [--format text|json]
//   node archive-source.mjs --search <words> [--root <dir>] [--format text|json]
//
//   <url>        the page to fetch (http or https)
//   --topic      folder for the dump (letters, digits, dashes)
//   --used-by    the reference page that cites the dump, for its `Used by:` line
//   --slug       file name after the date; default: host and path of the url
//   --list       print the dumps of a topic (date, status, url, title, path)
//   --search     print every dump whose text holds all the words (any case)
//   --root       an existing folder to use instead of ~/Documents/fetchedwebpages
//   --format     text (default) or json
//
// Prints the dump's path and one citation to paste into a reference page:
//   [<url>, read <date>, dump fetchedwebpages/<topic>/<file>]

// Exit codes: 0 written and readable, 1 network error (nothing written),
// 2 usage, 4 the page was not readable (the header-only dump is written).
//
// The request carries a plain client name and no personal data. No dependency:
// Node's fetch and a small HTML-to-text converter below (the prerender's
// visibleWords in shared/ui/prerender/run.mjs only counts words).

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import os from 'node:os';

// The one folder for every fetched page, outside any repository.
const DEFAULT_FOLDER = path.join(os.homedir(), 'Documents', 'fetchedwebpages');
const DUMP_EXTENSION = '.txt';
const MAX_BODY_BYTES = 400 * 1024;
const MIN_READABLE_CHARS = 200;
// A short page at another path than the one asked for is a bot check or an
// interstitial (developer.apple.com/forums answers a "verify-human" page), not
// the page.
const MIN_INTERSTITIAL_CHARS = 1000;
const TIMEOUT_MS = 30_000;
const CLIENT = 'archive-source/1';
const TOPIC = /^[a-z0-9][a-z0-9-]*$/;

function usage(message) {
  if (message) console.error(message);
  console.error('Usage: node archive-source.mjs <url> --topic <topic> [--used-by <page>] [--slug <slug>] [--root <dir>] [--format text|json]');
  console.error('       node archive-source.mjs --list <topic> [--root <dir>] [--format text|json]');
  console.error('       node archive-source.mjs --search <words> [--root <dir>] [--format text|json]');
  process.exit(2);
}

function parseArgs(argv) {
  const options = { url: null, topic: null, usedBy: null, slug: null, list: null, search: null, root: null, format: 'text' };
  const args = argv.slice(2);
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    const next = () => {
      index += 1;
      if (index >= args.length) usage(`${arg} needs a value`);
      return args[index];
    };
    if (arg === '--help' || arg === '-h') usage();
    else if (arg === '--topic') options.topic = next();
    else if (arg === '--used-by') options.usedBy = next();
    else if (arg === '--slug') options.slug = next();
    else if (arg === '--list') options.list = next();
    else if (arg === '--search') options.search = next();
    else if (arg === '--root') options.root = next();
    else if (arg === '--format') options.format = next();
    else if (arg.startsWith('--')) usage(`Unknown option ${arg}`);
    else if (!options.url) options.url = arg;
    else usage(`Unexpected argument ${arg}`);
  }
  if (!['text', 'json'].includes(options.format)) usage('--format is text or json');
  if (options.root !== null) {
    let isFolder = false;
    try {
      isFolder = statSync(options.root).isDirectory();
    } catch {
      isFolder = false;
    }
    if (!isFolder) usage(`--root: "${options.root}" is not an existing folder`);
  }
  if (options.search !== null) {
    if (options.url || options.list) usage('--search takes no url or --list');
    if (!options.search.trim()) usage('--search needs words');
    return options;
  }
  if (options.list) {
    if (!TOPIC.test(options.list)) usage(`--list: a topic is lowercase letters, digits and dashes, not "${options.list}"`);
    if (options.url) usage('--list takes no url');
    return options;
  }
  if (!options.url) usage('The url of the page is required');
  if (!options.topic) usage('--topic is required');
  if (!TOPIC.test(options.topic)) usage(`--topic: lowercase letters, digits and dashes, not "${options.topic}"`);
  try {
    const parsed = new URL(options.url);
    if (!['http:', 'https:'].includes(parsed.protocol)) usage(`Not an http(s) url: ${options.url}`);
  } catch {
    usage(`Not a url: ${options.url}`);
  }
  if (options.slug && !/^[a-z0-9][a-z0-9-]*$/.test(options.slug)) usage('--slug: lowercase letters, digits and dashes');
  return options;
}

function slugOf(url) {
  const parsed = new URL(url);
  const raw = `${parsed.hostname.replace(/^www\./, '')}${parsed.pathname}${parsed.search}`;
  const slug = raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return (slug || 'page').slice(0, 80).replace(/-+$/, '');
}

// ---- HTML to text -----------------------------------------------------------

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', reg: '®', trade: '™', hellip: '…', mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', euro: '€' };

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (whole, body) => {
    if (body[0] === '#') {
      const code = body[1].toLowerCase() === 'x' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    return ENTITIES[body.toLowerCase()] ?? whole;
  });
}

function titleOf(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeEntities(match[1]).replace(/\s+/g, ' ').trim() : '';
}

// Headings become `#` lines, links `[text](href)`, list items `- `, block
// elements paragraph breaks, <pre> a fenced block; scripts, styles, navigation
// chrome and hidden templates are dropped. Good enough to read a fact back,
// not a Markdown converter.
function htmlToText(html, baseUrl) {
  let text = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, ' ')
    .replace(/<(script|style|noscript|template|svg|iframe|nav|header|footer|aside|form|button|select)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<(script|style|noscript|template|svg|iframe)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  text = text.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (whole, body) => `\n\n\`\`\`\n${decodeEntities(body.replace(/<[^>]+>/g, '')).replace(/```/g, "'''")}\n\`\`\`\n\n`);
  text = text.replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (whole, href, body) => {
    const label = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!label || /^(javascript|#|mailto:|tel:)/i.test(href)) return label ? ` ${label} ` : ' ';
    let absolute = href;
    try {
      absolute = new URL(href, baseUrl).href;
    } catch {
      return ` ${label} `;
    }
    return ` [${label}](${absolute}) `;
  });
  text = text.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (whole, level, body) => `\n\n${'#'.repeat(Number(level))} ${body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`);
  text = text
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(li|tr|dt|dd)>/gi, '\n')
    .replace(/<\/(p|div|section|article|main|ul|ol|table|blockquote|dl|figure|figcaption|details|summary)>/gi, '\n\n')
    .replace(/<(td|th)\b[^>]*>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ');
  text = decodeEntities(text);
  return text
    .replace(/[ \t ]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function redirectedElsewhere(requested, resolved) {
  if (!resolved) return false;
  const strip = (url) => new URL(url).pathname.replace(/\/+$/, '').toLowerCase();
  return strip(requested) !== strip(resolved);
}

// ---- dumps ----------------------------------------------------------------

function utcStamp(when) {
  const iso = when.toISOString();
  return { date: iso.slice(0, 10), time: `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC` };
}

// Where the dumps live: --root, FETCHED_WEB_PAGES, or ~/Documents/fetchedwebpages.
// `sources` is the name a citation gives the folder.
function archiveOf(options) {
  const base = options.root !== null ? path.resolve(options.root) : process.env.FETCHED_WEB_PAGES ? path.resolve(process.env.FETCHED_WEB_PAGES) : DEFAULT_FOLDER;
  return { base, sources: path.basename(base) };
}

function dumpPath(archive, topic, date, slug) {
  const folder = path.join(archive.base, topic);
  mkdirSync(folder, { recursive: true });
  let name = `${date}-${slug}${DUMP_EXTENSION}`;
  for (let n = 2; existsSync(path.join(folder, name)); n += 1) name = `${date}-${slug}-${n}${DUMP_EXTENSION}`;
  return { folder, name, file: path.join(folder, name), rel: `${archive.sources}/${topic}/${name}` };
}

function header(fields) {
  return `${Object.entries(fields).map(([key, value]) => `${key}: ${value}`).join('\n')}\n`;
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': CLIENT, Accept: 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5', 'Accept-Language': 'en' },
    });
    const type = (response.headers.get('content-type') || '').toLowerCase();
    const textual = /^(text\/|application\/(xhtml\+xml|xml|json))/.test(type);
    const body = textual ? await response.text() : null;
    return { status: response.status, type, textual, body, finalUrl: response.url };
  } finally {
    clearTimeout(timer);
  }
}

async function archive(options) {
  const when = new Date();
  const { date, time } = utcStamp(when);
  const slug = options.slug || slugOf(options.url);
  let page;
  try {
    page = await fetchPage(options.url);
  } catch (error) {
    throw new Error(`fetch failed for ${options.url}: ${error.cause?.message || error.message}`);
  }

  const isHtml = /html|xml/.test(page.type);
  const title = page.textual && isHtml ? titleOf(page.body) : '';
  let text = '';
  if (page.textual) text = isHtml ? htmlToText(page.body, page.finalUrl || options.url) : page.body.trim();

  let reason = null;
  if (page.status >= 400) reason = `http ${page.status}`;
  else if (!page.textual) reason = `content type ${page.type || 'unknown'}`;
  else if (text.length < MIN_READABLE_CHARS) reason = `${text.length} characters of text after conversion (rendered by JavaScript)`;
  else if (redirectedElsewhere(options.url, page.finalUrl) && text.length < MIN_INTERSTITIAL_CHARS) reason = `redirected to ${page.finalUrl} with ${text.length} characters of text (a verification or interstitial page)`;

  const fields = {
    URL: options.url,
    Fetched: time,
    Topic: options.topic,
    Title: title || '-',
    Status: String(page.status),
    'Used by': options.usedBy || '-',
  };
  if (page.finalUrl && page.finalUrl !== options.url) fields.Resolved = page.finalUrl;

  let body;
  let truncated = false;
  if (reason) {
    body = `Body: not readable without a browser (${reason})\n`;
  } else {
    let bytes = Buffer.byteLength(text, 'utf8');
    if (bytes > MAX_BODY_BYTES) {
      truncated = true;
      text = Buffer.from(text, 'utf8').subarray(0, MAX_BODY_BYTES).toString('utf8').replace(/�$/, '');
      text += `\n\n[truncated at 400 KB by archive-source.mjs; the page had ${Math.round(bytes / 1024)} KB of text]`;
      bytes = MAX_BODY_BYTES;
    }
    body = `\n${text}\n`;
  }

  const target = dumpPath(archiveOf(options), options.topic, date, slug);
  writeFileSync(target.file, `${header(fields)}${body}`, 'utf8');
  const citation = `[${options.url}, read ${date}, dump ${target.rel}]`;
  const result = { url: options.url, status: page.status, title: fields.Title, readable: !reason, reason, truncated, path: target.rel, citation };
  if (options.format === 'json') {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(result.readable ? `written ${target.rel} (http ${page.status}${truncated ? ', truncated at 400 KB' : ''})` : `header only ${target.rel}: not readable without a browser (${reason})`);
    console.log(citation);
  }
  return reason ? 4 : 0;
}

function readHeader(file) {
  const fields = {};
  for (const line of readFileSync(file, 'utf8').split('\n', 12)) {
    const match = line.match(/^([A-Za-z ]+): (.*)$/);
    if (!match) break;
    fields[match[1]] = match[2];
  }
  return fields;
}

function list(options) {
  const archive = archiveOf(options);
  const folder = path.join(archive.base, options.list);
  const names = existsSync(folder) ? readdirSync(folder).filter((name) => name.endsWith(DUMP_EXTENSION)).sort() : [];
  const dumps = names.map((name) => {
    const fields = readHeader(path.join(folder, name));
    return { path: `${archive.sources}/${options.list}/${name}`, date: name.slice(0, 10), url: fields.URL || '-', status: fields.Status || '-', title: fields.Title || '-', usedBy: fields['Used by'] || '-', readable: !readFileSync(path.join(folder, name), 'utf8').includes('\nBody: not readable without a browser') };
  });
  if (options.format === 'json') {
    console.log(JSON.stringify({ topic: options.list, dumps }, null, 2));
  } else if (dumps.length === 0) {
    console.log(`no dumps under ${archive.sources}/${options.list}/`);
  } else {
    for (const dump of dumps) {
      console.log(`${dump.date}  ${dump.status.padEnd(4)} ${dump.readable ? 'text  ' : 'header'} ${dump.url}`);
      console.log(`            ${dump.title}  (${dump.path})`);
    }
    console.log(`${dumps.length} dump(s) under ${archive.sources}/${options.list}/`);
  }
  return 0;
}

// Every dump holding all the words, in any case, newest first.
function search(options) {
  const archive = archiveOf(options);
  const words = options.search.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [];
  const topics = existsSync(archive.base) ? readdirSync(archive.base).filter((name) => TOPIC.test(name) && statSync(path.join(archive.base, name)).isDirectory()) : [];
  for (const topic of topics) {
    for (const name of readdirSync(path.join(archive.base, topic))) {
      if (!name.endsWith(DUMP_EXTENSION)) continue;
      const file = path.join(archive.base, topic, name);
      const text = readFileSync(file, 'utf8').toLowerCase();
      if (!words.every((word) => text.includes(word))) continue;
      const fields = readHeader(file);
      hits.push({ path: `${archive.sources}/${topic}/${name}`, file, date: name.slice(0, 10), url: fields.URL || '-', title: fields.Title || '-' });
    }
  }
  hits.sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path));
  if (options.format === 'json') {
    console.log(JSON.stringify({ search: options.search, folder: archive.base, dumps: hits }, null, 2));
  } else {
    for (const hit of hits) console.log(`${hit.date}  ${hit.url}\n            ${hit.title}  (${hit.file})`);
    console.log(`${hits.length} dump(s) in ${archive.base} hold "${options.search}"`);
  }
  return hits.length > 0 ? 0 : 4;
}

async function main() {
  const options = parseArgs(process.argv);
  process.exit(options.search !== null ? search(options) : options.list ? list(options) : await archive(options));
}

main().catch((error) => {
  console.error(`archive-source: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
