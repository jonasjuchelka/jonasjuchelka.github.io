import fs from "./fs.js";
import path from "./path.js";
import de from "./i18n_dictionaries_de_json.js";
import { DEFAULT_LOCALE, LANGUAGES } from "./i18n_config_ts.js";
export { DEFAULT_LOCALE, LANGUAGES };
export { localePath, stripLocale } from "./i18n_config_ts.js";
const DICT_DIR = path.join(process.cwd(), "src", "i18n", "dictionaries");
let cache = null;
/** German plus every language with a dictionary file. Order follows the language catalogue. */
export function availableLocales() {
    if (!cache) {
        const files = new Set(fs.readdirSync(DICT_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, "")));
        cache = Object.keys(LANGUAGES).filter((c) => c === DEFAULT_LOCALE || files.has(c));
    }
    return cache;
}
export const nonDefaultLocales = () => availableLocales().filter((c) => c !== DEFAULT_LOCALE);
export const isRtl = (lang) => Boolean(LANGUAGES[lang]?.rtl);
function merge(base, over) {
    if (Array.isArray(base))
        return (Array.isArray(over) && over.length === base.length ? over : base);
    if (base && typeof base === "object") {
        const o = (over && typeof over === "object" ? over : {});
        return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, merge(v, o[k])]));
    }
    return (typeof over === typeof base ? over : base);
}
const dicts = new Map();
/** Missing or malformed keys fall back to German, so a partial translation never breaks the build. */
export function getDict(lang) {
    let d = dicts.get(lang);
    if (!d) {
        d = lang === DEFAULT_LOCALE ? de : merge(de, JSON.parse(fs.readFileSync(path.join(DICT_DIR, `${lang}.json`), "utf8")));
        dicts.set(lang, d);
    }
    return d;
}
export const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
