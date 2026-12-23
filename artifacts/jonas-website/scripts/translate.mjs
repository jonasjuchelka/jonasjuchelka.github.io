#!/usr/bin/env node
// Pre-translates the site into fixed languages with the Claude API and writes static files:
//   src/i18n/dictionaries/<lang>.json   (UI texts, translated from de.json)
//   content/<lang>/{projects,blog}/*.md (content files, translated from content/{projects,blog})
//   content/<lang>/cv.json              (CV texts, translated from content/cv.json; ids, years, links and files stay identical)
//   content/de/blog/*.md                (essays written in another language, translated into German)
// Usage: ANTHROPIC_API_KEY=... node scripts/translate.mjs [--langs es,fr] [--force] [--dry]
// Unchanged sources are skipped via src/i18n/.translation-cache.json (hashes only, no text).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { parse as parseYaml } from "yaml";

const root = path.resolve(import.meta.dirname, "..");
const DICT_DIR = path.join(root, "src/i18n/dictionaries");
const CONTENT = path.join(root, "content");
const CACHE_FILE = path.join(root, "src/i18n/.translation-cache.json");
const MODEL = process.env.TRANSLATE_MODEL || "claude-sonnet-5-5";

// Every language except German (the source). Keep in sync with LANGUAGES in src/i18n/config.ts.
// English started as a hand-written translation: an existing file without a cache entry is "adopted" as up to date
// (not overwritten), and from then on it is re-translated whenever the German source changes, like all other languages.
const NAMES = {
  en: "English", es: "Spanish", fr: "French", it: "Italian", pt: "Portuguese", nl: "Dutch", pl: "Polish", tr: "Turkish", ru: "Russian",
  uk: "Ukrainian", zh: "Chinese (Simplified)", ja: "Japanese", ko: "Korean", ar: "Arabic", hi: "Hindi",
};

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const langs = (opt("langs")?.split(",").map((s) => s.trim()).filter(Boolean)) ?? Object.keys(NAMES);
const unknown = langs.filter((l) => !NAMES[l]);
if (unknown.length) { console.error(`Unknown language code(s): ${unknown.join(", ")}. Add them to NAMES here and LANGUAGES in src/i18n/config.ts.`); process.exit(1); }
if (!flag("dry") && !process.env.ANTHROPIC_API_KEY) { console.error("Set ANTHROPIC_API_KEY (never commit it)."); process.exit(1); }

const sha = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 16);
const cache = fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")) : {};
const saveCache = () => fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2) + "\n");

const SYSTEM = (language) => `You are a professional translator for a personal academic website (deep learning student, TU Munich / UC Berkeley). Translate the German source into ${language}.
Rules:
- Natural, concise, neutral tone; keep the meaning exactly, add or remove nothing.
- Never translate or alter: proper names (Jonas Juchelka, Audition, Concentr8, comstruct, cycos, AIXTRON, ritzenhoefer & company, Colegio Tajamar, Pius-Gymnasium, Hans Rudolf Stiftung, Stiftung der Deutschen Wirtschaft, Deutsche SchülerAkademie, Jacob Rossel, Cloyne Court, Future Founders Initiative, TU Munich/TU München, UC Berkeley, Keras, Notion, TRM), the paper title "Less is More: Recursive Reasoning with Tiny Networks", code, math symbols, URLs, email addresses.
- Keep placeholders like {n} and all Markdown syntax exactly as is.
- Output only the requested format, no commentary.`;

// A rejected key fails every request the same way: stop the whole run at once and say what to do.
class AuthError extends Error {}

async function claude(language, user) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 8000, system: SYSTEM(language), messages: [{ role: "user", content: user }] }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.stop_reason === "max_tokens") throw new Error("answer cut off (max_tokens)");
      return data.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    }
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 2000 * attempt)); continue; }
    if (res.status === 401) throw new AuthError("Claude API 401: the API key was rejected. Create a new key at console.anthropic.com and update the repository secret ANTHROPIC_API_KEY.");
    throw new Error(`Claude API ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
  throw new Error("Claude API: retries exhausted");
}

// The model occasionally answers with something that is not the requested format (e.g. tool-call-like markup).
// Ask again (up to 3 attempts) instead of failing the whole language; only the last error is reported.
async function attempt(label, fn) {
  let last;
  for (let i = 1; i <= 3; i++) {
    try { return await fn(); } catch (e) { if (e instanceof AuthError) throw e; last = e; console.log(`  ${label}: attempt ${i} invalid (${e.message.slice(0, 80)})${i < 3 ? ", retrying" : ""}`); }
  }
  throw last;
}
const extractJson = (s) => { const a = s.indexOf("{"), b = s.lastIndexOf("}"); if (a < 0 || b < a) throw new Error("no JSON object in response"); return JSON.parse(s.slice(a, b + 1)); };
const stripFence = (s) => s.replace(/^```(?:json|markdown|md)?\s*\n/, "").replace(/\n```\s*$/, "");

/** Same keys, same array lengths, strings stay strings, placeholders {x} are preserved. */
function sameShape(src, out, where = "") {
  if (typeof src === "string") {
    if (typeof out !== "string" || !out.trim()) throw new Error(`${where}: expected non-empty string`);
    const ph = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join();
    if (ph(src) !== ph(out)) throw new Error(`${where}: placeholders changed`);
  } else if (Array.isArray(src)) {
    if (!Array.isArray(out) || out.length !== src.length) throw new Error(`${where}: array length changed`);
    src.forEach((v, i) => sameShape(v, out[i], `${where}[${i}]`));
  } else if (src && typeof src === "object") {
    if (!out || typeof out !== "object") throw new Error(`${where}: expected object`);
    const a = Object.keys(src).sort().join(), b = Object.keys(out).sort().join();
    if (a !== b) throw new Error(`${where}: keys changed`);
    for (const k of Object.keys(src)) sameShape(src[k], out[k], `${where}.${k}`);
  }
}

async function translateDict(lang) {
  const srcText = fs.readFileSync(path.join(DICT_DIR, "de.json"), "utf8");
  const h = sha(srcText + MODEL);
  const file = path.join(DICT_DIR, `${lang}.json`);
  if (!flag("force") && cache[lang]?.dict === h && fs.existsSync(file)) return console.log(`  ui: up to date`);
  if (!flag("force") && !cache[lang]?.dict && fs.existsSync(file)) {
    if (flag("dry")) return console.log(`  ui: would adopt existing file`);
    (cache[lang] ??= {}).dict = h; saveCache();
    return console.log(`  ui: adopted existing file as up to date`);
  }
  if (flag("dry")) return console.log(`  ui: would translate`);
  const out = await attempt("ui", async () => {
    const o = extractJson(await claude(NAMES[lang], `Translate all string values of this JSON from German. Keep every key unchanged. Return valid JSON only.\n\n${srcText}`));
    sameShape(JSON.parse(srcText), o);
    return o;
  });
  fs.writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
  (cache[lang] ??= {}).dict = h;
  saveCache();
  console.log(`  ui: written`);
}

function splitFile(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error("no frontmatter");
  return { fm: parseYaml(m[1]), body: m[2] };
}

// Essays can be written in any language (often English). The original stays in content/blog/; every other language,
// German included, gets a translation in content/<lang>/blog/. The site shows the translation with a button to the original.
// Keep detectLang in sync with src/lib/content.ts.
const LANG_NAMES = { de: "German", ...NAMES };
function detectLang(text) {
  const words = text.toLowerCase().match(/[a-zäöüß']+/g) ?? [];
  const count = (list) => words.filter((w) => list.includes(w)).length;
  const de = count(["der", "die", "das", "und", "ist", "nicht", "ich", "ein", "eine", "mit", "auf", "für", "zu", "wir", "sich", "auch", "dass"]);
  const en = count(["the", "and", "is", "not", "i", "a", "an", "with", "on", "for", "to", "we", "it", "also", "that", "you", "of"]);
  return en > de ? "en" : "de";
}
const origLang = (fm, body) => (typeof fm.lang === "string" && LANG_NAMES[fm.lang] ? fm.lang : detectLang(body));

async function translateContent(lang, onlyBlog = false) {
  for (const dir of onlyBlog ? ["blog"] : ["projects", "blog"]) {
    const srcDir = path.join(CONTENT, dir);
    if (!fs.existsSync(srcDir)) continue;
    for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
      const raw = fs.readFileSync(path.join(srcDir, file), "utf8");
      const { fm, body } = splitFile(raw);
      if (dir === "blog" && fm.draft !== false) continue; // drafts are not published, so not translated either
      const from = dir === "blog" ? origLang(fm, body) : "de";
      if (from === lang) {
        // Original language: the source itself is shown. Remove a stale copy so it cannot shadow the original.
        const stale = path.join(CONTENT, lang, dir, file);
        if (fs.existsSync(stale) && !flag("dry")) { fs.rmSync(stale); console.log(`  ${dir}/${file}: original language, removed copy`); }
        continue;
      }
      const key = `${dir}/${file}`;
      const h = sha(raw + MODEL);
      const outFile = path.join(CONTENT, lang, dir, file);
      if (!flag("force") && cache[lang]?.[key] === h && fs.existsSync(outFile)) { console.log(`  ${key}: up to date`); continue; }
      if (!flag("force") && !cache[lang]?.[key] && fs.existsSync(outFile)) {
        if (flag("dry")) { console.log(`  ${key}: would adopt existing file`); continue; }
        (cache[lang] ??= {})[key] = h; saveCache();
        console.log(`  ${key}: adopted existing file as up to date`);
        continue;
      }
      if (flag("dry")) { console.log(`  ${key}: would translate`); continue; }
      const text = await attempt(key, async () => {
        const t = stripFence(await claude(LANG_NAMES[lang],
          `Translate this Markdown file from ${LANG_NAMES[from]}. Translate the frontmatter values of title, summary, role, context and every entry of tags, and the whole body. Keep all other frontmatter keys and values (slug, order, published, date, updated, draft, lang) byte-identical. Return the complete file, starting with the --- frontmatter.\n\n${raw}`));
        const { fm: out } = splitFile(t);
        for (const k of ["slug", "order", "published", "date", "updated", "draft", "lang"]) {
          if (JSON.stringify(out[k]) !== JSON.stringify(fm[k])) throw new Error(`${key}: frontmatter field "${k}" changed`);
        }
        return t;
      });
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, text.endsWith("\n") ? text : text + "\n");
      (cache[lang] ??= {})[key] = h;
      saveCache();
      console.log(`  ${key}: written`);
    }
  }
}

// CV: only human-readable fields are sent; everything else is copied from the German source unchanged.
const CV_BATCH = 5;
const CV_TEXT = { entry: ["date", "place", "title", "org", "why"], entryLists: ["tags", "text", "points"], place: ["name", "when", "what"] };
// Optional "cv" block per entry: own wording for the PDF CV (title, org, points, extra). Only its texts are translated;
// flags like link, optional and hide are copied unchanged. Lists are only sent when the source has them, so the shape stays identical.
const CV_PDF = { text: ["title", "org"], lists: ["points", "extra"] };
function cvPdfStrings(c) {
  return {
    ...Object.fromEntries(CV_PDF.text.filter((f) => typeof c[f] === "string" && c[f]).map((f) => [f, c[f]])),
    ...Object.fromEntries(CV_PDF.lists.filter((f) => Array.isArray(c[f])).map((f) => [f, c[f]])),
  };
}
function cvStrings(cv) {
  return {
    places: Object.fromEntries(Object.entries(cv.places).map(([k, p]) => [k, Object.fromEntries(CV_TEXT.place.map((f) => [f, p[f]]))])),
    entries: cv.entries.map((e) => ({
      ...Object.fromEntries(CV_TEXT.entry.filter((f) => typeof e[f] === "string" && e[f]).map((f) => [f, e[f]])),
      ...Object.fromEntries(CV_TEXT.entryLists.map((f) => [f, e[f] ?? []])),
      ...(e.photo ? { photoAlt: e.photo.alt } : {}),
      links: (e.links ?? []).map((l) => l.label),
      ...(e.cv ? { cv: cvPdfStrings(e.cv) } : {}),
    })),
  };
}
function cvApply(cv, s) {
  const out = structuredClone(cv);
  for (const [k, p] of Object.entries(out.places)) for (const f of CV_TEXT.place) p[f] = s.places[k][f];
  out.entries.forEach((e, i) => {
    const t = s.entries[i];
    for (const f of CV_TEXT.entry) if (typeof t[f] === "string") e[f] = t[f];
    for (const f of CV_TEXT.entryLists) e[f] = t[f];
    if (e.photo) e.photo.alt = t.photoAlt;
    e.links = (e.links ?? []).map((l, j) => ({ ...l, label: t.links[j] }));
    if (e.cv && t.cv) {
      for (const f of CV_PDF.text) if (typeof e.cv[f] === "string" && typeof t.cv[f] === "string") e.cv[f] = t.cv[f];
      for (const f of CV_PDF.lists) if (Array.isArray(e.cv[f]) && Array.isArray(t.cv[f])) e.cv[f] = t.cv[f];
    }
  });
  return out;
}
async function translateCv(lang) {
  const srcFile = path.join(CONTENT, "cv.json");
  if (!fs.existsSync(srcFile)) return;
  const raw = fs.readFileSync(srcFile, "utf8");
  const h = sha(raw + MODEL);
  const outFile = path.join(CONTENT, lang, "cv.json");
  if (!flag("force") && cache[lang]?.cv === h && fs.existsSync(outFile)) return console.log(`  cv: up to date`);
  if (flag("dry")) return console.log(`  cv: would translate`);
  const src = JSON.parse(raw);
  const strings = cvStrings(src);
  // The whole CV in one answer is too long (cut off at max_tokens), so it goes in small parts.
  const part = (label, obj) => attempt(label, async () => {
    const o = extractJson(await claude(NAMES[lang], `Translate all string values of this JSON (part of a CV) from German. Keep every key and the array lengths unchanged. Dates like "08.2025 – 10.2025" keep their numbers. Return valid JSON only.\n\n${JSON.stringify(obj, null, 1)}`));
    sameShape(obj, o);
    return o;
  });
  const out = { places: (await part("cv places", { places: strings.places })).places, entries: [] };
  for (let i = 0; i < strings.entries.length; i += CV_BATCH) {
    out.entries.push(...(await part(`cv entries ${i + 1}+`, { entries: strings.entries.slice(i, i + CV_BATCH) })).entries);
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(cvApply(src, out), null, 2) + "\n");
  (cache[lang] ??= {}).cv = h;
  saveCache();
  console.log(`  cv: written`);
}

function reportFailure(e) {
  if (e instanceof AuthError) { console.log(`::error title=Translation API key rejected::${e.message}`); process.exit(1); }
  console.error(`  FAILED: ${e.message}`);
  process.exitCode = 1;
}
for (const lang of langs) {
  console.log(`${lang} (${NAMES[lang]})`);
  try { await translateDict(lang); await translateContent(lang); await translateCv(lang); }
  catch (e) { reportFailure(e); }
}
// German readers get essays that were written in another language as a translation, too.
if (!opt("langs")) {
  console.log("de (German, essays only)");
  try { await translateContent("de", true); }
  catch (e) { reportFailure(e); }
}
