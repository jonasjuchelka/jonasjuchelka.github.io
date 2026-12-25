const __m={},__c={};const __r=n=>{if(__c[n])return __c[n].exports;const m=__c[n]={exports:{}};__m[n](m,m.exports,__r);return m.exports};
__m["components_BrandLogo_tsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PATHS = void 0;
exports.BrandLogo = BrandLogo;
const jsx_runtime_1 = require("jsx.js");
// Original vector paths from the supplied logo file (Zeichenflaeche 31.0.svg). Do not edit paths.
exports.PATHS = [
    {
        "fill": "#82c4f5",
        "d": "M444.53,368.56c-28.68,49.35-91.95,155.64-157.32,155.64-32.48,0-45.97-15.18-47.66-18.14-3.37-6.75-2.95-10.97,6.33-11.81,9.28-.84,13.92,10.97,26.99,10.97,50.19,.42,139.61-163.23,154.79-190.22,5.48-9.7,45.97-81.4,18.56-80.56-22.78,.84-79.72,52.72-89.42,69.59-3.37,6.33-12.65,10.54-16.87,5.9-5.9-6.33-1.27-13.92,4.64-20.67,28.26-33.32,86.47-72.97,131.17-72.97,55.25,0-.84,99.54-31.21,152.26Z"
    },
    {
        "fill": "#82c4f5",
        "d": "M480.41,464.3c-67.06,0,1.69-159.86,89-159.86,7.59,0,14.34,.84,17.72,5.48,.84,1.27,4.22,7.17,.84,7.17-4.22-.42-6.75,0-11.39,1.27-21.09,6.75-34.59,18.56-51.88,42.18-17.29,23.62-32.48,64.95-22.78,72.97,11.81,9.7,59.89-23.2,81.83-95.32,.84-3.37,1.27-16.03,14.34-15.61"
    },
    {
        "fill": "#74afdb",
        "d": "M803.09,.75c-7.77,1.73-18.13,3.46-37.13,3.46-13.81,0-56.12-2.59-67.35-2.59-20.72,0-41.45,.86-60.44,1.73-252.15,14.69-367.01,120.04-367.01,248.7,0,73.4,43.17,106.21,88.94,116.57,9.5,1.73,12.09,1.73,12.96-.86,.86-2.59-.86-4.32-8.64-7.77-29.36-14.68-50.08-45.77-50.08-93.26,0-145.07,112.26-243.52,292.75-243.52,35.4,0,46.63,12.09,46.63,28.5,0,17.27-11.22,38.86-19,58.72l-16.41,39.72-3.45,8.64-8.63,20.73-66.5,162.34c-123.48,298.79-265.97,335.92-344.55,335.92-107.08,0-151.99-67.36-151.99-131.26,0-90.67,55.27-160.62,127.8-180.48,6.9-1.73,12.09-3.46,11.22-7.77-.86-3.46-5.18-2.59-12.95-1.73C94.13,372.07,0,424.74,0,543.92c0,86.35,76.86,151.99,188.25,151.99,96.72,0,277.2-43.18,395.5-334.19l74.26-182.21,29.36-69.95c29.36-69.95,50.95-94.13,78.58-94.13,15.55,0,30.23-2.59,40.59-6.05,9.5-2.59,7.77-12.09-3.46-8.64Z"
    }
];
function BrandLogo({ className }) {
    return ((0, jsx_runtime_1.jsx)("svg", { className: className, viewBox: "0 0 812.72 695.9", "aria-hidden": "true", focusable: "false", children: exports.PATHS.map((p, i) => (0, jsx_runtime_1.jsx)("path", { fill: p.fill, d: p.d }, i)) }));
}

};
__m["components_Footer_tsx.js"]=function(module,exports,require){"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Footer = Footer;
const jsx_runtime_1 = require("jsx.js");
const link_js_1 = __importDefault(require("link.js"));
const components_BrandLogo_tsx_js_1 = require("components_BrandLogo_tsx.js");
const lib_site_ts_js_1 = require("lib_site_ts.js");
const lib_i18n_ts_js_1 = require("lib_i18n_ts.js");
function Footer({ lang }) {
    const t = (0, lib_i18n_ts_js_1.getDict)(lang);
    return ((0, jsx_runtime_1.jsxs)("footer", { className: "site-footer dark", children: [(0, jsx_runtime_1.jsxs)("div", { className: "wrap site-footer__grid", children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(components_BrandLogo_tsx_js_1.BrandLogo, { className: "site-footer__logo" }), (0, jsx_runtime_1.jsx)("p", { className: "site-footer__name", children: "Jonas Juchelka" }), (0, jsx_runtime_1.jsx)("p", { className: "site-footer__line", lang: "en", children: t.footer.line })] }), (0, jsx_runtime_1.jsxs)("ul", { className: "site-footer__links", "aria-label": t.ui.contactAria, children: [(0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/kontakt/"), children: t.footer.contact }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: lib_site_ts_js_1.LINKEDIN, rel: "me noopener noreferrer", children: "LinkedIn" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { href: lib_site_ts_js_1.GITHUB, rel: "me noopener noreferrer", children: "GitHub" }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: "/feed.xml", prefetch: false, children: t.footer.rss }) })] }), (0, jsx_runtime_1.jsxs)("ul", { className: "site-footer__links", "aria-label": t.ui.legalAria, children: [(0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/impressum/"), children: t.footer.imprint }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/datenschutz/"), children: t.footer.privacy }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/login/"), children: t.nav.private }) })] })] }), (0, jsx_runtime_1.jsx)("div", { className: "wrap site-footer__base", children: (0, jsx_runtime_1.jsx)("span", { children: t.footer.base }) })] }));
}

};
__m["components_Header_tsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Header = Header;
const jsx_runtime_1 = require("jsx.js");
const components_LanguageSwitcher_tsx_js_1 = require("components_LanguageSwitcher_tsx.js");
const components_LogoMark_tsx_js_1 = require("components_LogoMark_tsx.js");
const components_LogoPlayer_tsx_js_1 = require("components_LogoPlayer_tsx.js");
const components_NavLinks_tsx_js_1 = require("components_NavLinks_tsx.js");
const components_ThemeToggle_tsx_js_1 = require("components_ThemeToggle_tsx.js");
const lib_site_ts_js_1 = require("lib_site_ts.js");
const lib_i18n_ts_js_1 = require("lib_i18n_ts.js");
function Header({ lang }) {
    const t = (0, lib_i18n_ts_js_1.getDict)(lang);
    const locales = (0, lib_i18n_ts_js_1.availableLocales)().map((code) => ({ code, name: lib_i18n_ts_js_1.LANGUAGES[code].name }));
    const items = lib_site_ts_js_1.NAV_PATHS.map((n) => ({ href: n.href, key: n.key, label: t.nav[n.key] }));
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsx)("header", { className: "site-header", children: (0, jsx_runtime_1.jsxs)("div", { className: "wrap site-header__inner", children: [(0, jsx_runtime_1.jsx)(components_LogoPlayer_tsx_js_1.LogoPlayer, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/"), label: t.ui.homeAria, children: (0, jsx_runtime_1.jsx)(components_LogoMark_tsx_js_1.LogoMark, {}) }), (0, jsx_runtime_1.jsx)("nav", { "aria-label": t.ui.mainNav, className: "site-header__nav", children: (0, jsx_runtime_1.jsxs)("ul", { className: "nav", children: [(0, jsx_runtime_1.jsx)(components_NavLinks_tsx_js_1.NavLinks, { lang: lang, items: items }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(components_ThemeToggle_tsx_js_1.ThemeToggle, { darkLabel: t.blog.themeDark, lightLabel: t.blog.themeLight }) }), (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(components_LanguageSwitcher_tsx_js_1.LanguageSwitcher, { lang: lang, locales: locales, t: t.lang, endpoint: (0, lib_site_ts_js_1.translateEndpoint)() }) }), (0, jsx_runtime_1.jsx)("li", { className: "nav__burger-li", children: (0, jsx_runtime_1.jsx)(components_NavLinks_tsx_js_1.MobileMenu, { lang: lang, items: items, openLabel: t.nav.menuOpen, closeLabel: t.nav.menuClose, title: t.nav.menu }) })] }) })] }) }) }));
}

};
__m["components_LanguageSwitcher_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LanguageSwitcher = LanguageSwitcher;
const jsx_runtime_1 = require("jsx.js");
const link_js_1 = __importDefault(require("link.js"));
const nav_js_1 = require("nav.js");
const react_1 = require("compat.js");
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
const MAX_ITEMS = 300;
const MAX_CHARS = 12000;
const LANG_RE = /^[\p{L}\p{M}][\p{L}\p{M} ()'\-]{1,39}$/u;
/** All visible text nodes except the switcher itself, scripts and styles. */
function collectTextNodes() {
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
            const el = n.parentElement;
            if (!el || el.closest("[data-no-translate], script, style, noscript, svg title, svg desc"))
                return NodeFilter.FILTER_REJECT;
            const v = n.nodeValue ?? "";
            if (!/\p{L}/u.test(v) || /^\s*(https?:\/\/|\S+@\S+\s*$)/.test(v))
                return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        },
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode())
        out.push(n);
    return out;
}
function LanguageSwitcher({ lang, locales, t, endpoint }) {
    const pathname = (0, nav_js_1.usePathname)() || "/";
    const rest = (0, i18n_config_ts_js_1.stripLocale)(pathname);
    const [status, setStatus] = (0, react_1.useState)("idle");
    const [target, setTarget] = (0, react_1.useState)("");
    const originals = (0, react_1.useRef)(new Map());
    const originalDir = (0, react_1.useRef)("");
    function restore() {
        originals.current.forEach((v, node) => { node.nodeValue = v; });
        originals.current.clear();
        if (originalDir.current)
            document.documentElement.dir = originalDir.current;
        setStatus("idle");
    }
    // Client-side navigation renders fresh German/pre-translated text, so a live translation no longer applies.
    (0, react_1.useEffect)(() => {
        originals.current.clear();
        setStatus("idle");
    }, [pathname]);
    async function translate() {
        const language = target.trim();
        if (!endpoint || !LANG_RE.test(language))
            return;
        setStatus("loading");
        try {
            const nodes = collectTextNodes();
            const unique = [...new Set(nodes.map((n) => (n.nodeValue ?? "").trim()))];
            const total = unique.reduce((a, s) => a + s.length, 0);
            if (!unique.length || unique.length > MAX_ITEMS || total > MAX_CHARS)
                throw new Error("size");
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ language, texts: unique }),
            });
            if (!res.ok)
                throw new Error(String(res.status));
            const data = (await res.json());
            if (!Array.isArray(data.texts) || data.texts.length !== unique.length || data.texts.some((x) => typeof x !== "string"))
                throw new Error("shape");
            const translated = data.texts;
            const map = new Map(unique.map((s, i) => [s, translated[i]]));
            originals.current.clear();
            originalDir.current = document.documentElement.dir || "ltr";
            for (const node of nodes) {
                const raw = node.nodeValue ?? "";
                const tr = map.get(raw.trim());
                if (!tr)
                    continue;
                originals.current.set(node, raw);
                node.nodeValue = raw.replace(raw.trim(), () => tr);
            }
            document.documentElement.dir = i18n_config_ts_js_1.RTL_ENGLISH_NAMES.includes(language) ? "rtl" : "ltr";
            setStatus("done");
        }
        catch {
            setStatus("error");
        }
    }
    return ((0, jsx_runtime_1.jsxs)("div", { className: "lang", "data-no-translate": true, children: [(0, jsx_runtime_1.jsxs)("details", { className: "lang__details", children: [(0, jsx_runtime_1.jsxs)("summary", { className: "lang__summary", "aria-label": t.label, children: [(0, jsx_runtime_1.jsxs)("svg", { className: "lang__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [(0, jsx_runtime_1.jsx)("circle", { cx: "12", cy: "12", r: "9" }), (0, jsx_runtime_1.jsx)("path", { d: "M3 12h18" }), (0, jsx_runtime_1.jsx)("path", { d: "M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9z" })] }), (0, jsx_runtime_1.jsx)("span", { children: lang.toUpperCase() }), (0, jsx_runtime_1.jsx)("svg", { className: "lang__chev", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)("path", { d: "M2 4l4 4 4-4" }) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "lang__menu", children: [(0, jsx_runtime_1.jsx)("ul", { className: "lang__list", lang: "und", children: locales.map((l) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, i18n_config_ts_js_1.localePath)(l.code, rest), hrefLang: l.code, lang: l.code, "aria-current": l.code === lang ? "true" : undefined, children: l.name }) }, l.code))) }), endpoint ? ((0, jsx_runtime_1.jsxs)("form", { className: "lang__live", onSubmit: (e) => { e.preventDefault(); void translate(); }, children: [(0, jsx_runtime_1.jsx)("label", { htmlFor: "live-lang", children: t.more }), (0, jsx_runtime_1.jsx)("input", { id: "live-lang", list: "live-langs", value: target, onChange: (e) => setTarget(e.target.value), placeholder: t.choose, maxLength: 40, autoComplete: "off" }), (0, jsx_runtime_1.jsx)("datalist", { id: "live-langs", children: i18n_config_ts_js_1.LIVE_LANGUAGES.map((n) => (0, jsx_runtime_1.jsx)("option", { value: n }, n)) }), (0, jsx_runtime_1.jsx)("button", { type: "submit", className: "btn btn--ghost", disabled: status === "loading" || !LANG_RE.test(target.trim()), children: status === "loading" ? t.translating : "OK" })] })) : null] })] }), status === "done" || status === "error" ? ((0, jsx_runtime_1.jsxs)("div", { className: "live-notice", role: status === "error" ? "alert" : "status", children: [(0, jsx_runtime_1.jsx)("span", { children: status === "error" ? t.error : t.notice }), status === "done" ? (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: restore, children: t.showOriginal }) : (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: () => setStatus("idle"), children: "\u00D7" })] })) : null] }));
}

};
__m["components_LogoMark_tsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogoMark = LogoMark;
const jsx_runtime_1 = require("jsx.js");
const components_BrandLogo_tsx_js_1 = require("components_BrandLogo_tsx.js");
const components_Schriftzug_tsx_js_1 = require("components_Schriftzug_tsx.js");
// Schreibweg des großen J (Mitte des Strichs): linke Spitze, über den Bogen oben, Schaft, Schweif links unten.
const J_PATH = "M364 368C312 356 272 318 272 250C272 120 420 18 640 4L814 4L738 14C722 70 692 130 662 200L590 372C470 662 300 700 188 698C70 692 0 630 2 540C5 440 80 386 142 366";
const START = [0, 0.16, 0.32, 0.48, 0.64];
function letterInk(li) {
    const ink = components_Schriftzug_tsx_js_1.NAME_INK.filter((b) => b[0] === li);
    const d0 = Math.min(...ink.map((b) => b[3])), d1 = Math.max(...ink.map((b) => b[3]));
    const k = (li < 4 ? 0.16 : 0.09) / (d1 - d0 + 0.02);
    return ink.map((b, i) => ((0, jsx_runtime_1.jsx)("path", { d: b[1], pathLength: 1, strokeWidth: b[2], style: { "--d": `${(START[li] + (b[3] - d0) * k).toFixed(3)}s`, "--t": `${Math.max(0.006, b[4] * k).toFixed(3)}s` } }, i)));
}
function LogoMark() {
    return ((0, jsx_runtime_1.jsxs)("svg", { className: "logo-mark", viewBox: "0 0 812.72 695.9", "aria-hidden": "true", focusable: "false", children: [(0, jsx_runtime_1.jsxs)("defs", { children: [components_Schriftzug_tsx_js_1.NAME.map((d, i) => (0, jsx_runtime_1.jsx)("clipPath", { id: `lg-n-${i}`, children: (0, jsx_runtime_1.jsx)("path", { d: d }) }, i)), (0, jsx_runtime_1.jsx)("mask", { id: "lg-mask-j", maskUnits: "userSpaceOnUse", x: "-80", y: "-80", width: "980", height: "860", children: (0, jsx_runtime_1.jsx)("path", { className: "lg-pen", pathLength: 1, d: J_PATH, strokeWidth: 124 }) })] }), (0, jsx_runtime_1.jsx)("g", { className: "lg-word", transform: "translate(5.02 -238.54) scale(.7478)", children: components_Schriftzug_tsx_js_1.NAME.map((_, i) => (0, jsx_runtime_1.jsx)("g", { clipPath: `url(#lg-n-${i})`, className: `lg-ink${i > 1 ? " lg-go" : ""}`, children: letterInk(i) }, i)) }), (0, jsx_runtime_1.jsx)("path", { className: "lg-st", d: components_BrandLogo_tsx_js_1.PATHS[0].d, fill: components_BrandLogo_tsx_js_1.PATHS[0].fill }), (0, jsx_runtime_1.jsx)("path", { className: "lg-st", d: components_BrandLogo_tsx_js_1.PATHS[1].d, fill: components_BrandLogo_tsx_js_1.PATHS[1].fill }), (0, jsx_runtime_1.jsx)("path", { className: "lg-j", mask: "url(#lg-mask-j)", d: components_BrandLogo_tsx_js_1.PATHS[2].d, fill: components_BrandLogo_tsx_js_1.PATHS[2].fill })] }));
}

};
__m["components_LogoPlayer_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogoPlayer = LogoPlayer;
const jsx_runtime_1 = require("jsx.js");
const link_js_1 = __importDefault(require("link.js"));
const nav_js_1 = require("nav.js");
const react_1 = require("compat.js");
/** Spielt die Logo-Animation bei jedem Seitenaufruf. Auf der Startseite erst, wenn die Leiste oben angekommen ist:
 *  dann fährt die weiße Insel herein, und J und Inselrand laufen gemeinsam nach links (site.css, „Logo und Animation“).
 *  Steht der Schriftzug wieder im Bild, verschwindet die Insel, damit der Name nie doppelt zu sehen ist. */
function LogoPlayer({ href, label, children }) {
    const ref = (0, react_1.useRef)(null);
    const path = (0, nav_js_1.usePathname)();
    (0, react_1.useEffect)(() => {
        const el = ref.current;
        if (!el)
            return;
        let timer = 0, played = false;
        const play = () => {
            played = true;
            el.classList.remove("play");
            void el.getBoundingClientRect();
            el.classList.add("play");
            window.clearTimeout(timer);
            timer = window.setTimeout(() => el.classList.remove("play"), 2800);
        };
        const hero = document.querySelector("[data-hero]");
        if (!hero) {
            play();
            return () => window.clearTimeout(timer);
        }
        const head = el.closest("header");
        const onScroll = () => {
            const on = (head ? head.getBoundingClientRect().top : hero.getBoundingClientRect().bottom) < 6;
            if (on === el.classList.contains("is-on"))
                return;
            el.classList.toggle("is-on", on);
            if (on && !played)
                play();
            if (!on) {
                window.clearTimeout(timer);
                el.classList.remove("play");
            }
        };
        el.classList.remove("is-on");
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.clearTimeout(timer); el.classList.remove("is-on", "play"); };
    }, [path]);
    return (0, jsx_runtime_1.jsx)(link_js_1.default, { ref: ref, href: href, className: "logo", "aria-label": label, children: children });
}

};
__m["components_NavLinks_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavLinks = NavLinks;
exports.MobileMenu = MobileMenu;
const jsx_runtime_1 = require("jsx.js");
const link_js_1 = __importDefault(require("link.js"));
const nav_js_1 = require("nav.js");
const react_1 = require("compat.js");
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
function useActive(lang) {
    const path = (0, i18n_config_ts_js_1.stripLocale)((0, nav_js_1.usePathname)() || "/");
    return (href) => (href === "/" ? path === "/" : path.startsWith(href));
}
/** Menü oben (Mac). Aktuelle Seite: Himmelblau-Strich darunter, wie überall auf der Seite. */
function NavLinks({ lang, items }) {
    const active = useActive(lang);
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: items.map((n) => ((0, jsx_runtime_1.jsx)("li", { className: n.key === "private" ? "nav__login-li" : "nav__li", children: (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, i18n_config_ts_js_1.localePath)(lang, n.href), className: n.key === "private" ? "nav__private" : undefined, "aria-current": active(n.href) ? "page" : undefined, "data-testid": `link-nav-${n.key}`, children: n.label }) }, n.href))) }));
}
const ICONS = {
    home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
    projects: "m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    blog: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4",
    contact: "M3 6h18v12H3zM3 7l9 6 9-6",
    private: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
};
/** Handy: alles hinter einem Hamburger-Knopf, der unten rechts schwebt. Das Menü klappt von unten als Blatt auf (Dialog), Login als Pille unten. */
function MobileMenu({ lang, items, openLabel, closeLabel, title }) {
    const active = useActive(lang);
    const dlg = (0, react_1.useRef)(null);
    const btn = (0, react_1.useRef)(null);
    const path = (0, nav_js_1.usePathname)();
    const close = () => dlg.current?.close();
    const open = () => { dlg.current?.showModal(); document.documentElement.classList.add("sheet-open"); };
    (0, react_1.useEffect)(() => { close(); }, [path]);
    (0, react_1.useEffect)(() => {
        const d = dlg.current;
        if (!d)
            return;
        const onClose = () => { document.documentElement.classList.remove("sheet-open"); btn.current?.focus(); };
        d.addEventListener("close", onClose);
        return () => d.removeEventListener("close", onClose);
    }, []);
    const login = items.find((n) => n.key === "private");
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("button", { ref: btn, type: "button", className: "burger", "aria-haspopup": "dialog", "aria-label": openLabel, onClick: open, "data-testid": "button-menu", children: (0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: (0, jsx_runtime_1.jsx)("path", { d: "M4 7h16M4 12h16M4 17h16" }) }) }), (0, jsx_runtime_1.jsx)("dialog", { ref: dlg, className: "mnav", "aria-label": title, onClick: (e) => {
                    if (e.target === dlg.current)
                        close();
                }, children: (0, jsx_runtime_1.jsxs)("div", { className: "mnav__p", children: [(0, jsx_runtime_1.jsxs)("div", { className: "mnav__top", children: [(0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: title }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "sheet__x", onClick: close, "aria-label": closeLabel, children: (0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: (0, jsx_runtime_1.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) }) })] }), (0, jsx_runtime_1.jsx)("ul", { className: "mnav__list", children: items.filter((n) => n.key !== "private").map((n) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { href: (0, i18n_config_ts_js_1.localePath)(lang, n.href), onClick: close, "aria-current": active(n.href) ? "page" : undefined, children: [(0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: (0, jsx_runtime_1.jsx)("path", { d: ICONS[n.key] ?? ICONS.home }) }), (0, jsx_runtime_1.jsx)("span", { children: n.label })] }) }, n.href))) }), login ? ((0, jsx_runtime_1.jsx)("p", { className: "mnav__login", children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { href: (0, i18n_config_ts_js_1.localePath)(lang, login.href), onClick: close, className: "btn", "aria-current": active(login.href) ? "page" : undefined, children: [(0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: (0, jsx_runtime_1.jsx)("path", { d: ICONS.private }) }), login.label] }) })) : null] }) })] }));
}

};
__m["components_NextPage_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NextPage = NextPage;
const jsx_runtime_1 = require("jsx.js");
// „Als Nächstes“ am Ende der vier Hauptseiten: ein großer Link zur nächsten Seite (Home → Projekte → Blog → Kontakt → Home).
// Wer ganz unten angekommen ist und weiterscrollt (Mausrad, Trackpad oder Wischen), landet automatisch dort.
// Der Balken im Link zeigt, wie weit es noch ist. Nichts wird doppelt angezeigt, es ist nur ein Link.
const link_js_1 = __importDefault(require("link.js"));
const nav_js_1 = require("nav.js");
const react_1 = require("compat.js");
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
const ORDER = ["/", "/projects/", "/blog/", "/kontakt/"];
const WHEEL_GOAL = 520; // so viel Scrollweg (px) über das Ende hinaus, bis es weitergeht
const TOUCH_GOAL = 150;
function NextPage({ lang, labels, label, hint }) {
    const raw = (0, i18n_config_ts_js_1.stripLocale)((0, nav_js_1.usePathname)() || "/");
    const path = raw.endsWith("/") ? raw : `${raw}/`;
    const router = (0, nav_js_1.useRouter)();
    const ref = (0, react_1.useRef)(null);
    const i = ORDER.indexOf(path);
    const next = i < 0 ? null : ORDER[(i + 1) % ORDER.length];
    const href = next ? (0, i18n_config_ts_js_1.localePath)(lang, next) : "";
    (0, react_1.useEffect)(() => {
        if (!next)
            return;
        const el = ref.current;
        let sum = 0, idle = 0, startY = -1, gone = false;
        const blocked = () => /\b(sheet-open|rd-open)\b/.test(document.documentElement.className);
        const atEnd = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const show = (v) => el?.style.setProperty("--np", String(Math.min(1, v)));
        const go = () => {
            if (gone)
                return;
            gone = true;
            show(1);
            router.push(href);
        };
        const reset = () => { sum = 0; show(0); };
        const onWheel = (e) => {
            if (blocked())
                return;
            if (e.deltaY <= 0 || !atEnd()) {
                if (e.deltaY < 0)
                    reset();
                return;
            }
            sum += Math.min(e.deltaY, 120);
            show(sum / WHEEL_GOAL);
            clearTimeout(idle);
            idle = window.setTimeout(reset, 900);
            if (sum >= WHEEL_GOAL)
                go();
        };
        const onStart = (e) => { startY = !blocked() && atEnd() ? e.touches[0].clientY : -1; };
        const onMove = (e) => {
            if (startY < 0) {
                if (!blocked() && atEnd())
                    startY = e.touches[0].clientY;
                return;
            }
            show((startY - e.touches[0].clientY) / TOUCH_GOAL);
        };
        const onEnd = (e) => {
            if (startY >= 0 && startY - (e.changedTouches[0]?.clientY ?? startY) >= TOUCH_GOAL)
                go();
            else
                reset();
            startY = -1;
        };
        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("touchstart", onStart, { passive: true });
        window.addEventListener("touchmove", onMove, { passive: true });
        window.addEventListener("touchend", onEnd, { passive: true });
        return () => {
            clearTimeout(idle);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onStart);
            window.removeEventListener("touchmove", onMove);
            window.removeEventListener("touchend", onEnd);
        };
    }, [next, href, router]);
    if (!next)
        return null;
    const key = next === "/" ? "home" : next === "/projects/" ? "projects" : next === "/blog/" ? "blog" : "contact";
    return ((0, jsx_runtime_1.jsx)("nav", { className: "wrap nextpage", "aria-label": label, children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { ref: ref, href: href, className: "nextpage__a", "data-testid": "link-next-page", children: [(0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: label }), (0, jsx_runtime_1.jsxs)("span", { className: "nextpage__t", children: [labels[key], " ", (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u2192" })] }), (0, jsx_runtime_1.jsx)("span", { className: "nextpage__hint", children: hint }), (0, jsx_runtime_1.jsx)("span", { className: "nextpage__bar", "aria-hidden": "true" })] }) }));
}

};
__m["components_Schriftzug_tsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NAME_INK = exports.NAME = void 0;
exports.Schriftzug = Schriftzug;
const jsx_runtime_1 = require("jsx.js");
const lib_site_ts_js_1 = require("lib_site_ts.js");
exports.NAME = [
    "M 629.46 608.23 C 569.68 608.23 491.86 661.24 454.07 705.79 C 446.17 714.82 439.96 724.96 447.87 733.43 C 453.51 739.63 465.92 733.99 470.42 725.52 C 483.4 702.98 559.53 633.6 590 632.48 C 626.65 631.35 572.51 727.23 565.17 740.2 C 544.87 776.29 425.31 995.12 358.18 994.55 C 340.71 994.55 334.5 978.76 322.09 979.88 C 309.68 981.02 309.12 986.65 313.64 995.68 C 315.89 999.63 333.93 1019.93 377.37 1019.93 C 464.78 1019.93 549.39 877.8 587.73 811.82 C 628.34 741.32 703.36 608.23 629.46 608.23 Z M 629.46 608.23",
    "M 801.48 763.88 C 801.48 755.99 795.84 750.91 788.51 750.35 C 771.03 749.79 770.46 766.7 769.34 771.21 C 740.01 867.65 675.71 911.65 659.92 898.68 C 646.95 887.96 667.25 832.7 690.37 801.1 C 713.5 769.52 731.54 753.73 759.75 744.71 C 765.95 743.01 769.34 742.45 774.98 743.01 C 779.48 743.01 774.98 735.12 773.84 733.43 C 769.34 727.23 760.31 726.1 750.15 726.1 C 633.42 726.1 541.48 939.85 631.15 939.85 C 703.92 939.85 801.48 830.99 801.48 763.88 Z M 801.48 763.88",
    "M 1058.09 776.85 C 1061.48 771.77 1077.26 753.16 1057.53 735.68 C 1049.64 728.35 1033.28 728.35 1018.05 732.87 C 963.9 748.09 913.15 797.16 877.62 837.2 C 897.36 810.7 909.2 793.77 917.65 780.24 C 926.69 765.57 936.84 748.09 922.17 735.68 C 913.72 728.91 907.51 727.23 901.87 727.23 C 891.72 727.23 887.2 728.91 881 737.37 C 868.59 753.73 859.58 767.26 841.53 795.46 C 825.17 821.41 808.81 847.35 796.4 866.52 C 772.15 904.32 773.84 926.3 789.64 934.21 C 801.48 939.85 816.7 941.54 822.34 933.07 C 832.5 918.41 863.51 871.04 895.11 840.02 C 931.2 805.05 942.48 797.16 965.59 783.05 C 975.75 776.85 994.92 768.96 980.83 789.82 C 934.58 858.63 915.4 922.37 959.95 938.15 C 965.59 939.85 975.19 940.98 975.19 933.65 C 974.62 910.52 997.75 870.48 1014.67 843.96 C 1036.09 810.7 1041.73 802.23 1058.09 776.85 Z M 1058.09 776.85",
    "M 1296.66 751.48 C 1296.66 732.3 1266.77 724.96 1236.32 725.52 C 1226.16 725.52 1212.63 727.23 1199.65 730.6 C 1111.1 754.85 1040.61 873.85 1049.63 924.05 C 1052.46 939.27 1095.88 966.35 1201.91 850.74 C 1185.55 874.99 1182.74 933.07 1217.69 943.23 C 1224.47 944.91 1232.93 946.62 1233.49 939.27 C 1234.61 922.93 1239.69 903.74 1253.22 874.43 C 1262.25 854.68 1278.61 829.3 1289.9 811.82 C 1293.83 805.62 1297.79 789.82 1289.32 781.93 C 1282.55 775.73 1274.66 770.65 1265.07 771.21 C 1248.72 772.34 1238.57 789.26 1222.77 806.18 C 1134.22 902.05 1116.18 895.85 1123.52 869.91 C 1136.49 824.23 1199.65 747.52 1250.97 747.52 C 1274.66 747.52 1265.07 764.45 1278.05 767.84 C 1281.43 768.96 1286.5 769.52 1291.02 766.7 C 1294.4 764.45 1296.66 755.99 1296.66 751.48 Z M 1296.66 751.48",
    "M 1488.97 757.12 C 1488.97 735.68 1445.55 726.1 1429.75 726.1 C 1390.28 726.1 1346.28 746.96 1345.72 830.43 C 1345.72 909.38 1341.77 935.9 1310.75 908.26 C 1293.83 893.6 1283.69 909.96 1295.53 925.18 C 1301.73 932.51 1314.14 940.41 1323.16 942.1 C 1385.77 952.26 1394.78 896.41 1398.17 881.2 C 1413.97 810.13 1411.14 749.21 1451.19 751.48 C 1465.28 752.04 1460.2 772.34 1476.56 772.9 C 1485.03 772.9 1488.97 765.57 1488.97 757.12 Z M 1488.97 757.12",
];
const SUB = [
    "M 584.04 1030.25 L 589.93 1016.21 C 595.82 1002.16 600.16 997.32 605.71 997.32 C 608.84 997.32 611.79 996.78 613.87 996.1 C 615.77 995.58 615.43 993.67 613.16 994.36 C 611.62 994.71 609.52 995.05 605.71 995.05 C 602.95 995.05 594.45 994.53 592.18 994.53 C 588.02 994.53 583.87 994.71 580.04 994.88 C 529.41 997.83 506.34 1018.99 506.34 1044.83 C 506.34 1059.57 515.01 1066.16 524.21 1068.24 C 526.12 1068.58 526.63 1068.58 526.8 1068.07 C 526.98 1067.55 526.63 1067.19 525.07 1066.5 C 519.18 1063.55 515.01 1057.32 515.01 1047.77 C 515.01 1018.64 537.55 998.86 573.8 998.86 C 580.91 998.86 583.16 1001.3 583.16 1004.6 C 583.16 1008.07 580.91 1012.39 579.35 1016.38 L 576.05 1024.36 L 575.37 1026.1 L 573.63 1030.25 L 560.27 1062.86 C 535.48 1122.86 506.87 1130.33 491.09 1130.33 C 469.57 1130.33 460.55 1116.8 460.55 1103.96 C 460.55 1085.75 471.66 1071.71 486.23 1067.72 C 487.62 1067.38 488.65 1067.02 488.48 1066.16 C 488.3 1065.46 487.45 1065.64 485.88 1065.82 C 470.79 1068.92 451.88 1079.52 451.88 1103.44 C 451.88 1120.78 467.32 1133.97 489.7 1133.97 C 509.12 1133.97 545.37 1125.3 569.12 1066.85 Z M 584.04 1030.25",
    "M 690.7 1056.97 C 690.7 1077.78 675.78 1086.1 660.87 1086.1 C 648.03 1086.1 630.85 1079.86 630.85 1056.97 L 630.85 1037.72 C 630.85 1031.99 631.21 1029.22 632.25 1027.32 C 633.98 1024.19 638.5 1021.94 642.14 1021.94 C 643.87 1021.94 645.09 1021.94 645.09 1021.07 C 645.09 1020.38 644.21 1020.38 642.65 1020.38 C 637.62 1020.38 631.56 1020.72 626.53 1020.72 C 621.32 1020.72 616.64 1020.38 610.23 1020.38 C 608.84 1020.38 607.79 1020.38 607.79 1021.24 C 607.79 1021.94 609.53 1021.94 610.92 1021.94 C 614.39 1021.94 618.54 1023.85 620.64 1027.32 C 621.67 1029.22 622.18 1032.16 622.18 1037.72 L 622.18 1056.97 C 622.18 1082.63 641.43 1090.44 658.26 1090.44 C 677 1090.44 695.2 1081.07 695.2 1056.97 L 695.2 1037.72 C 695.2 1032.16 695.54 1029.22 696.59 1027.32 C 698.5 1023.85 703.01 1021.94 706.29 1021.94 C 707.85 1021.94 709.42 1021.94 709.42 1021.07 C 709.42 1020.38 708.56 1020.38 707 1020.38 C 700.23 1020.38 696.76 1020.72 693.12 1020.72 C 689.65 1020.72 684.45 1020.38 678.9 1020.38 C 677.34 1020.38 676.46 1020.38 676.46 1021.24 C 676.46 1021.94 677.85 1021.94 679.42 1021.94 C 682.71 1021.94 687.04 1023.85 689.14 1027.32 C 690.17 1029.22 690.7 1032.16 690.7 1037.72 Z M 690.7 1056.97",
    "M 810.7 1067.19 C 811.21 1065.64 809.67 1065.28 809.14 1066.5 C 805.67 1075.35 793.18 1087.49 773.93 1087.49 C 754.51 1087.49 734.04 1077.6 734.04 1054.71 C 734.04 1031.82 753.82 1022.11 773.76 1022.11 C 791.28 1022.11 803.24 1029.05 806.71 1044.83 C 806.89 1046.03 808.28 1045.86 808.28 1044.66 L 808.28 1026.27 C 808.28 1025.24 807.93 1024.88 807.23 1024.88 C 806.37 1024.88 805.49 1026.44 802.2 1025.05 C 790.76 1020.72 782.43 1019.16 773.93 1019.16 C 751.74 1019.16 722.78 1028.17 722.78 1054.88 C 722.78 1081.42 751.56 1090.44 773.76 1090.44 C 789.71 1090.44 796.14 1089.05 800.29 1087.49 C 803.59 1086.27 804.81 1084.36 807.57 1076.22 Z M 810.7 1067.19",
    "M 841.58 1075.35 C 841.58 1079.69 841.41 1081.94 840.53 1083.5 C 838.97 1086.44 835.33 1087.83 832.03 1087.83 C 830.64 1087.83 829.26 1087.83 829.26 1088.53 C 829.26 1089.22 830.3 1089.22 831.51 1089.22 C 836.72 1089.22 841.92 1089.05 845.91 1089.05 C 849.89 1089.05 855.09 1089.22 860.12 1089.22 C 861.34 1089.22 862.39 1089.22 862.39 1088.53 C 862.39 1087.83 860.83 1087.83 859.61 1087.83 C 856.31 1087.83 852.67 1086.44 851.11 1083.5 C 850.25 1081.94 850.06 1079.69 850.06 1075.35 L 850.06 1055.41 C 850.06 1055.07 850.25 1054.88 850.59 1054.88 L 912.33 1054.88 C 912.67 1054.88 912.84 1055.07 912.84 1055.41 L 912.84 1075.35 C 912.84 1079.69 912.67 1081.94 911.81 1083.5 C 910.25 1086.27 906.08 1087.83 903.31 1087.83 C 902.09 1087.83 900.53 1087.83 900.53 1088.53 C 900.53 1089.22 901.58 1089.22 902.8 1089.22 C 908.17 1089.22 913.01 1089.05 917.19 1089.05 C 921.17 1089.05 926.2 1089.22 931.23 1089.22 C 932.62 1089.22 933.48 1089.22 933.48 1088.53 C 933.48 1087.83 932.09 1087.83 930.89 1087.83 C 928.11 1087.83 923.78 1086.27 922.22 1083.5 C 921.34 1081.94 921.34 1079.69 921.34 1075.35 L 921.34 1031.82 C 921.34 1028.88 921.51 1027.32 922.22 1026.1 C 923.78 1023.32 928.11 1021.77 930.89 1021.77 C 932.09 1021.77 933.48 1021.77 933.48 1021.07 C 933.48 1020.38 932.62 1020.38 931.23 1020.38 C 926.2 1020.38 921.17 1020.72 917.01 1020.72 C 913.01 1020.72 907.81 1020.38 902.8 1020.38 C 901.58 1020.38 900.53 1020.38 900.53 1021.07 C 900.53 1021.77 902.09 1021.94 903.31 1021.94 C 906.08 1021.94 910.25 1023.32 911.81 1026.1 C 912.5 1027.32 912.84 1028.88 912.84 1031.82 L 912.84 1050.38 C 912.84 1050.55 912.67 1050.72 912.33 1050.72 L 850.59 1050.72 C 850.25 1050.72 850.06 1050.38 850.06 1050.38 L 850.06 1031.82 C 850.06 1028.88 850.42 1027.32 851.11 1026.1 C 852.67 1023.32 856.83 1021.77 859.61 1021.77 C 860.83 1021.77 862.39 1021.77 862.39 1021.07 C 862.39 1020.38 861.34 1020.38 860.12 1020.38 C 854.92 1020.38 849.89 1020.72 845.91 1020.72 C 841.92 1020.72 836.72 1020.38 831.51 1020.38 C 830.3 1020.38 829.26 1020.38 829.26 1021.07 C 829.26 1021.77 830.81 1021.94 832.03 1021.94 C 834.81 1021.94 839.14 1023.32 840.7 1026.1 C 841.41 1027.32 841.58 1028.88 841.58 1031.82 Z M 841.58 1075.35",
    "M 1015.17 1089.22 C 1023.14 1089.22 1024.19 1088.36 1026.26 1081.42 L 1029.39 1071.02 C 1029.56 1070.32 1028.51 1069.8 1028 1070.85 C 1021.76 1084.02 1014.66 1085.58 1001.12 1085.58 L 986.91 1085.58 C 973.03 1085.58 972.33 1083.85 972.33 1073.27 L 972.33 1055.41 C 972.33 1055.07 972.5 1054.88 972.86 1054.88 L 997.83 1054.88 C 1005.45 1054.88 1009.09 1058 1010.31 1062 C 1010.83 1063.38 1010.83 1064.6 1011.53 1064.6 C 1012.39 1064.6 1012.22 1063.21 1012.22 1062 C 1012.22 1059.39 1011.87 1055.58 1011.87 1053.14 C 1011.87 1050.55 1012.22 1046.57 1012.22 1043.96 C 1012.22 1042.75 1012.39 1041.53 1011.53 1041.53 C 1010.83 1041.53 1010.66 1042.57 1010.31 1043.96 C 1008.92 1048.3 1005.28 1051.07 997.83 1051.07 L 972.86 1051.07 C 972.5 1051.07 972.33 1051.07 972.33 1050.55 L 972.33 1034.08 C 972.33 1025.05 974.23 1023.85 982.05 1023.85 L 1003.03 1023.85 C 1015.34 1023.85 1021.94 1024.19 1022.62 1036.33 C 1022.62 1037.55 1024.01 1037.55 1024.19 1036.5 L 1025.92 1020.21 C 1026.09 1019.5 1025.75 1019.16 1025.05 1019.16 C 1024.19 1019.16 1022.8 1020.38 1017.08 1020.38 L 981.87 1020.38 C 977.19 1020.38 972.69 1020.72 967.66 1020.72 C 963.84 1020.72 959.16 1020.38 954.3 1020.38 C 952.22 1020.38 951.7 1020.38 951.7 1021.07 C 951.7 1021.77 952.22 1021.77 954.12 1021.77 C 956.91 1021.77 961.41 1023.14 962.97 1025.92 C 963.84 1027.32 964.01 1029.91 964.01 1034.25 L 964.01 1077.78 C 964.01 1080.72 963.66 1082.46 962.97 1083.67 C 961.41 1086.44 956.91 1087.83 954.12 1087.83 C 952.22 1087.83 951.7 1087.83 951.7 1088.53 C 951.7 1089.22 952.22 1089.22 954.3 1089.22 C 959.5 1089.22 964.36 1089.05 968.34 1089.05 C 971.64 1089.05 974.94 1089.22 986.55 1089.22 Z M 1015.17 1089.22",
    "M 1067.72 1036.67 C 1067.72 1030.78 1068.06 1028 1069.1 1026.27 C 1071.02 1023.5 1075.69 1021.94 1078.99 1021.94 C 1080.38 1021.94 1081.94 1021.94 1081.94 1021.24 C 1081.94 1020.38 1081.06 1020.38 1079.5 1020.38 C 1073.27 1020.38 1068.06 1020.72 1062.86 1020.72 C 1057.83 1020.72 1052.63 1020.38 1047.42 1020.38 C 1045.86 1020.38 1045 1020.38 1045 1021.24 C 1045 1021.94 1046.38 1021.94 1047.94 1021.94 C 1051.24 1021.94 1055.75 1023.5 1057.66 1026.27 C 1058.88 1028 1059.22 1030.96 1059.22 1036.67 L 1059.22 1073.78 C 1059.22 1080.89 1056.97 1087.66 1047.94 1087.66 C 1047.25 1087.66 1046.74 1088.17 1046.74 1088.53 C 1046.74 1088.71 1047.25 1089.22 1047.77 1089.22 C 1052.8 1089.22 1058 1089.05 1062.69 1089.05 C 1069.28 1089.05 1071.36 1089.22 1078.13 1089.22 L 1113.16 1089.22 C 1117.83 1089.22 1118.88 1088.53 1120.44 1083.16 L 1124.6 1069.11 C 1124.77 1068.24 1123.38 1067.89 1123.03 1068.75 C 1115.92 1084.36 1107.25 1085.58 1093.74 1085.58 L 1080.55 1085.58 C 1067.89 1085.58 1067.72 1082.63 1067.72 1073.1 Z M 1067.72 1036.67",
    "M 1201.08 1035.28 C 1215.12 1023.32 1219.81 1022.46 1226.92 1021.77 C 1227.44 1021.77 1227.78 1021.41 1227.78 1021.07 C 1227.78 1020.55 1227.61 1020.38 1226.92 1020.38 C 1222.23 1020.38 1217.2 1020.72 1212.34 1020.72 C 1207.5 1020.72 1202.47 1020.38 1197.61 1020.38 C 1196.75 1020.38 1196.56 1020.72 1196.56 1021.24 C 1196.56 1021.41 1196.92 1021.77 1197.61 1021.77 C 1201.95 1021.77 1204.55 1022.46 1204.55 1024.36 C 1204.55 1026.1 1202.47 1028.88 1197.78 1032.86 L 1160.5 1064.77 L 1160.5 1037.72 C 1160.5 1031.99 1160.84 1029.05 1161.89 1027.32 C 1163.8 1023.85 1168.47 1021.77 1171.77 1021.77 C 1173.16 1021.77 1174.72 1021.77 1174.72 1021.07 C 1174.72 1020.38 1173.84 1020.38 1172.3 1020.38 C 1166.05 1020.38 1161.53 1020.72 1156.16 1020.72 C 1151.14 1020.72 1145.41 1020.38 1140.2 1020.38 C 1138.64 1020.38 1137.78 1020.38 1137.78 1021.07 C 1137.78 1021.77 1139.17 1021.77 1140.73 1021.77 C 1144.02 1021.77 1148.36 1023.85 1150.44 1027.32 C 1151.48 1029.22 1152 1032.16 1152 1037.72 L 1152 1071.88 C 1152 1077.6 1151.48 1080.38 1150.44 1082.28 C 1148.53 1085.75 1144.02 1087.66 1140.73 1087.66 C 1139.17 1087.66 1137.78 1087.66 1137.78 1088.53 C 1137.78 1089.22 1138.64 1089.22 1140.2 1089.22 C 1146.62 1089.22 1150.95 1089.05 1156.16 1089.05 C 1161.19 1089.05 1167.09 1089.22 1172.3 1089.22 C 1173.84 1089.22 1174.72 1089.22 1174.72 1088.53 C 1174.72 1087.66 1173.16 1087.66 1171.77 1087.66 C 1168.47 1087.66 1163.8 1085.75 1161.89 1082.28 C 1160.84 1080.38 1160.5 1077.6 1160.5 1071.88 L 1160.5 1070.14 L 1179.75 1053.5 C 1207.33 1089.05 1210.61 1089.91 1223.62 1089.91 C 1225.87 1089.91 1229.69 1089.91 1233.33 1089.22 C 1235.42 1088.88 1234.89 1087.66 1232.98 1087.83 C 1221.37 1089.22 1217.37 1088.17 1186.34 1047.94 Z M 1201.08 1035.28",
    "M 1313.8 1073.44 C 1315.53 1076.22 1318.31 1080.89 1318.31 1083.5 C 1318.31 1085.58 1316.75 1087.83 1311.38 1087.83 C 1310.16 1087.83 1309.81 1088 1309.81 1088.53 C 1309.81 1089.05 1310.16 1089.22 1311.38 1089.22 C 1316.58 1089.22 1321.61 1089.05 1326.81 1089.05 C 1331.84 1089.05 1336 1089.22 1341.03 1089.22 C 1342.59 1089.22 1342.77 1089.05 1342.77 1088.53 C 1342.77 1088 1342.42 1087.83 1340.86 1087.83 C 1333.92 1087.83 1330.28 1083.85 1325.08 1075.52 L 1296.28 1029.05 C 1291.08 1020.72 1290.56 1020.38 1283.28 1020.38 L 1273.56 1020.38 C 1272.36 1020.38 1271.83 1020.55 1271.83 1021.07 C 1271.83 1021.58 1272.36 1021.77 1273.56 1021.77 C 1279.3 1021.77 1282.41 1023.5 1284.14 1025.75 L 1258.83 1066.16 C 1249.81 1080.55 1244.95 1087.83 1235.25 1087.83 C 1233.86 1087.83 1233.52 1088 1233.52 1088.53 C 1233.52 1089.05 1233.86 1089.22 1235.25 1089.22 C 1239.92 1089.22 1244.78 1089.05 1249.81 1089.05 C 1254.67 1089.05 1259.52 1089.22 1264.55 1089.22 C 1265.59 1089.22 1266.11 1089.05 1266.11 1088.53 C 1266.11 1088 1265.59 1087.83 1264.55 1087.83 C 1255.53 1087.83 1255.02 1084.89 1255.02 1082.28 C 1255.02 1078.82 1260.22 1071.02 1262.47 1067.38 L 1263.69 1065.28 L 1308.78 1065.28 Z M 1286.41 1029.05 L 1306.52 1061.82 L 1265.94 1061.82 Z M 1286.41 1029.05",
];
exports.NAME_INK = [
    [0, "M455.5 725.5L457.3 721.4", 35.9, 0.25, 0.012, 21.9],
    [0, "M457.3 721.4L459.9 717.7L462.6 714.1L465.4 710.6L468.2 707.1L471.3 703.8L474.4 700.6L477.6 697.4L480.9 694.2", 36.8, 0.254, 0.023, 22.1],
    [0, "M480.9 694.2L484.0 691.1L487.2 687.8L490.6 684.9L494.8 683.7", 34.1, 0.277, 0.012, 22.3],
    [0, "M494.8 683.7L498.0 681.2L498.7 679.0", 30.8, 0.286, 0.012, 21.6],
    [0, "M498.7 679.0L501.3 675.4L504.6 672.4L508.1 669.5L511.7 666.8L515.2 663.9L518.8 661.3L522.5 658.6L526.1 656.0", 32.6, 0.289, 0.014, 19.4],
    [0, "M526.1 656.0L529.7 653.3L533.4 650.7L537.1 648.2L541.3 646.5L543.5 646.8", 29.4, 0.303, 0.012, 17.7],
    [0, "M543.5 646.8L545.5 647.7", 21.7, 0.314, 0.012, 17.0],
    [0, "M545.5 647.7L547.3 649.1", 16.8, 0.316, 0.012, 16.8],
    [0, "M547.3 649.1L546.9 647.1", 16.0, 0.317, 0.012, 16.7],
    [0, "M546.9 647.1L546.9 644.8", 21.1, 0.319, 0.012, 16.6],
    [0, "M546.9 644.8L549.2 641.0", 25.8, 0.321, 0.012, 16.4],
    [0, "M549.2 641.0L552.9 638.5L556.9 636.3L560.9 634.2L564.9 632.3L569.0 630.4L573.1 628.5L577.3 626.8L581.6 625.4", 25.9, 0.324, 0.017, 16.5],
    [0, "M581.6 625.4L585.9 624.4L590.4 623.5L594.9 623.2L597.1 623.2", 30.2, 0.342, 0.012, 23.4],
    [0, "M597.1 623.2L601.4 624.1L604.4 627.3L608.4 628.5L610.7 628.4", 39.7, 0.352, 0.012, 30.3],
    [0, "M610.7 628.4L615.2 628.4", 49.6, 0.361, 0.012, 35.2],
    [0, "M615.2 628.4L619.5 629.5L621.4 630.8", 61.1, 0.364, 0.012, 37.2],
    [0, "M621.4 630.8L624.6 633.8L627.8 637.1L629.3 638.8", 76.1, 0.369, 0.012, 41.0],
    [0, "M629.3 638.8L631.0 642.9L630.9 647.4L630.5 651.8L629.8 656.2L628.8 660.7L627.7 665.1L626.6 669.4L625.2 673.7", 79.6, 0.38, 0.021, 50.5],
    [0, "M625.2 673.7L623.8 677.9L622.3 682.2L620.7 686.4L619.2 690.6L617.4 694.8L615.7 698.9L613.9 703.0L612.1 707.2", 75.5, 0.401, 0.012, 54.9],
    [0, "M612.1 707.2L610.2 711.3L608.4 715.3L606.4 719.4L604.4 723.5L602.5 727.5L600.3 731.5L598.4 735.5L597.5 739.9", 75.1, 0.413, 0.014, 53.2],
    [0, "M597.5 739.9L597.5 744.4L596.6 748.7L592.9 751.2L589.5 754.3L586.6 757.6L584.2 761.4L581.9 765.4L579.8 769.3", 75.1, 0.427, 0.019, 53.3],
    [0, "M579.8 769.3L577.6 773.2L575.4 777.1L573.1 781.1L570.9 785.0L568.7 788.9L566.4 792.7L564.1 796.6L561.9 800.6", 75.7, 0.446, 0.012, 54.0],
    [0, "M561.9 800.6L559.7 804.5L557.4 808.3L555.1 812.2L552.8 816.1L550.5 820.0L548.3 823.9L547.4 828.3L547.4 832.8", 75.5, 0.458, 0.017, 52.9],
    [0, "M547.4 832.8L547.7 837.2L544.3 839.1L540.3 841.1L538.6 842.6", 71.2, 0.475, 0.012, 52.8],
    [0, "M538.6 842.6L535.5 845.8L532.6 849.3L530.1 853.0L527.6 856.8L525.2 860.6L522.7 864.3L520.3 868.1L517.8 871.9", 75.3, 0.486, 0.014, 52.6],
    [0, "M517.8 871.9L515.3 875.6L512.7 879.3L510.1 883.0L507.6 886.7L505.0 890.4L502.5 894.1L499.9 897.8L497.2 901.4", 75.1, 0.5, 0.012, 53.8],
    [0, "M497.2 901.4L494.5 905.0L491.8 908.6L489.4 912.4L486.8 916.1L483.8 919.4L480.9 922.9L478.1 926.4L475.3 929.9", 73.9, 0.512, 0.012, 52.4],
    [0, "M475.3 929.9L472.4 933.4L469.5 936.8L466.7 940.3L463.7 943.6L460.6 947.0L457.6 950.3L454.5 953.6L451.4 956.8", 71.0, 0.524, 0.012, 49.7],
    [0, "M451.4 956.8L448.1 960.0L445.0 963.1L441.8 966.3L438.4 969.3L434.9 972.1L430.7 973.5L428.4 973.5", 66.9, 0.536, 0.015, 44.8],
    [0, "M428.4 973.5L423.9 973.6L421.9 977.2L421.1 981.6", 55.9, 0.551, 0.012, 41.3],
    [0, "M421.1 981.6L418.4 985.2L415.0 988.1L411.3 990.7L407.5 993.1L403.5 995.2L399.5 997.3L395.5 999.2L391.3 1000.9", 57.4, 0.561, 0.019, 35.3],
    [0, "M391.3 1000.9L387.1 1002.5L382.7 1003.3L378.2 1003.0", 48.1, 0.58, 0.012, 30.8],
    [0, "M378.2 1003.0L374.0 1001.3", 38.4, 0.588, 0.012, 29.2],
    [0, "M374.0 1001.3L370.7 1004.1L368.7 1005.2", 36.2, 0.59, 0.012, 28.1],
    [0, "M368.7 1005.2L364.3 1005.6L359.8 1005.6L355.3 1005.6L350.8 1004.9L346.5 1003.8L342.3 1002.3L338.3 1000.2L334.7 997.4", 36.4, 0.593, 0.025, 22.6],
    [0, "M334.7 997.4L332.5 993.6L331.7 991.5", 32.9, 0.619, 0.012, 17.3],
    [0, "M331.7 991.5L327.3 991.4", 30.6, 0.624, 0.012, 16.1],
    [0, "M327.3 991.4L323.1 989.9L319.7 987.0", 32.6, 0.627, 0.012, 14.8],
    [0, "M319.7 987.0L318.4 985.2", 23.2, 0.636, 0.012, 13.9],
    [0, "M318.4 985.2L317.3 983.2", 17.8, 0.638, 0.012, 13.5],
    [1, "M773.0 736.7L770.8 736.6", 15.3, 0.851, 0.012, 12.5],
    [1, "M770.8 736.6L768.5 736.3", 19.3, 0.852, 0.012, 13.0],
    [1, "M768.5 736.3L764.1 735.4", 23.8, 0.854, 0.012, 14.1],
    [1, "M764.1 735.4L759.6 735.2L755.1 735.4", 29.1, 0.859, 0.012, 15.8],
    [1, "M755.1 735.4L750.7 736.2L746.3 737.0L744.0 737.5", 34.9, 0.867, 0.012, 18.6],
    [1, "M744.0 737.5L739.7 738.8L735.4 740.1L731.2 741.6L726.8 742.6L722.3 742.8L719.0 745.7L717.4 747.3", 44.2, 0.875, 0.015, 25.6],
    [1, "M717.4 747.3L713.8 750.1L710.0 752.5L706.3 755.0L702.8 757.8L699.2 760.6", 53.1, 0.889, 0.012, 33.7],
    [1, "M699.2 760.6L695.7 763.4L692.2 766.3L688.9 769.3L685.7 772.5L682.5 775.7L679.3 778.9L676.1 782.0L672.8 785.1", 61.5, 0.898, 0.015, 38.4],
    [1, "M672.8 785.1L668.7 786.8L664.1 786.8", 61.1, 0.913, 0.012, 42.5],
    [1, "M664.1 786.8L661.6 789.7L661.7 794.3", 55.9, 0.92, 0.012, 43.9],
    [1, "M661.7 794.3L661.6 798.8L659.8 803.0L657.4 806.8L654.9 810.5", 67.9, 0.928, 0.012, 45.7],
    [1, "M654.9 810.5L652.4 814.3L650.1 818.1L648.0 822.1L645.9 826.1L643.7 830.1L641.7 834.1L639.5 838.1L636.8 841.6", 72.8, 0.938, 0.016, 44.2],
    [1, "M636.8 841.6L633.5 844.6L629.4 846.4L627.1 846.5", 70.6, 0.954, 0.012, 46.6],
    [1, "M627.1 846.5L622.6 846.5", 53.9, 0.964, 0.012, 47.0],
    [1, "M622.6 846.5L619.6 848.1L622.6 851.4", 47.9, 0.968, 0.012, 47.2],
    [1, "M622.6 851.4L625.7 854.7", 58.4, 0.977, 0.012, 47.4],
    [1, "M625.7 854.7L627.9 858.6L628.1 863.1", 72.4, 0.982, 0.012, 47.4],
    [1, "M628.1 863.1L628.1 867.6L627.7 872.1L626.9 876.5L626.1 880.9L625.9 885.4L625.3 889.9L625.0 894.5L623.0 898.4", 72.8, 0.989, 0.019, 43.5],
    [1, "M623.0 898.4L619.9 901.7L616.7 904.9L615.2 906.5", 72.8, 1.008, 0.012, 46.6],
    [1, "M615.2 906.5L611.6 909.2", 56.1, 1.018, 0.012, 44.7],
    [1, "M611.6 909.2L607.2 910.0", 45.4, 1.022, 0.012, 43.1],
    [1, "M607.2 910.0L610.5 910.0", 42.3, 1.027, 0.012, 41.8],
    [1, "M610.5 910.0L615.0 910.0", 53.5, 1.03, 0.012, 40.8],
    [1, "M615.0 910.0L619.6 910.0", 64.6, 1.035, 0.012, 40.2],
    [1, "M619.6 910.0L623.9 911.0L627.4 913.8L630.6 917.0L632.2 918.6", 72.8, 1.039, 0.015, 39.2],
    [1, "M632.2 918.6L634.4 922.4", 59.2, 1.054, 0.012, 37.2],
    [1, "M634.4 922.4L634.8 926.9", 48.3, 1.059, 0.012, 36.5],
    [1, "M634.8 926.9L634.8 930.1", 36.6, 1.063, 0.012, 36.1],
    [1, "M634.8 930.1L634.8 927.9", 34.5, 1.066, 0.012, 36.0],
    [1, "M634.8 927.9L635.6 923.5", 45.2, 1.069, 0.012, 36.1],
    [1, "M635.6 923.5L638.4 919.9L640.0 918.3", 57.0, 1.073, 0.012, 35.8],
    [1, "M640.0 918.3L643.9 916.2L648.4 916.0L653.0 916.0L655.2 916.0", 60.9, 1.08, 0.012, 33.1],
    [1, "M655.2 916.0L659.8 916.0L664.2 915.8L668.7 915.1", 50.0, 1.092, 0.012, 29.1],
    [1, "M668.7 915.1L673.1 914.0L677.5 913.9", 41.7, 1.097, 0.012, 28.9],
    [1, "M677.5 913.9L681.7 915.6", 34.9, 1.102, 0.012, 28.6],
    [1, "M681.7 915.6L683.7 912.6", 29.6, 1.105, 0.012, 28.0],
    [1, "M683.7 912.6L686.1 908.8L687.9 907.4", 35.7, 1.108, 0.012, 27.2],
    [1, "M687.9 907.4L691.5 904.8L695.2 902.3L699.0 899.8L702.6 897.1L706.2 894.3L709.7 891.4L713.1 888.5L716.5 885.6", 36.0, 1.113, 0.014, 23.8],
    [1, "M716.5 885.6L719.8 882.5L723.0 879.3L726.2 876.1L729.8 873.4L734.2 872.3", 36.8, 1.127, 0.012, 25.0],
    [1, "M734.2 872.3L735.7 868.3L736.1 866.2", 36.8, 1.137, 0.012, 25.7],
    [1, "M736.1 866.2L738.2 862.2L741.1 858.7L743.9 855.2L746.5 851.5L749.1 847.9L751.7 844.2L754.2 840.4L756.7 836.6", 42.5, 1.14, 0.014, 26.8],
    [1, "M756.7 836.6L759.0 832.8L761.4 828.9L763.7 825.1L766.3 821.3L769.5 818.2L773.7 816.6", 43.8, 1.154, 0.013, 29.1],
    [1, "M773.7 816.6L774.1 813.3L773.2 811.3", 40.1, 1.167, 0.012, 29.9],
    [1, "M773.2 811.3L773.4 806.8L774.8 802.5L776.4 798.3L778.0 794.1L779.7 789.9L781.2 785.6L782.4 781.3L783.5 777.0", 46.5, 1.172, 0.019, 27.2],
    [1, "M783.5 777.0L784.8 772.6L787.3 768.8L789.0 767.4", 45.4, 1.191, 0.012, 23.1],
    [1, "M789.0 767.4L793.2 765.8", 36.2, 1.202, 0.012, 21.7],
    [1, "M793.2 765.8L795.4 765.8", 25.4, 1.207, 0.012, 21.3],
    [2, "M900.0 738.2L900.0 742.8", 46.1, 1.419, 0.012, 37.2],
    [2, "M900.0 742.8L900.0 747.3", 57.8, 1.423, 0.012, 38.7],
    [2, "M900.0 747.3L900.0 751.9L899.9 754.2", 71.4, 1.427, 0.012, 40.3],
    [2, "M899.9 754.2L898.3 758.4L895.9 762.3L893.4 766.1L890.8 769.9L888.3 773.8L885.7 777.6L883.1 781.3L881.8 783.2", 76.2, 1.434, 0.017, 47.0],
    [2, "M881.8 783.2L879.2 786.9L876.7 790.7L874.1 794.4L871.5 798.3L868.9 802.0L866.1 805.6L862.9 808.9L861.3 810.4", 75.5, 1.451, 0.013, 53.7],
    [2, "M861.3 810.4L857.3 812.8L855.2 816.5L855.1 821.0L854.1 825.4L852.6 829.8", 76.4, 1.464, 0.013, 56.0],
    [2, "M852.6 829.8L851.2 834.1L850.2 838.6L848.5 842.8L845.8 846.5L843.2 850.2L840.5 853.9L837.8 857.6L836.6 859.5", 86.9, 1.477, 0.015, 56.7],
    [2, "M836.6 859.5L834.0 863.2L831.1 866.8L827.8 870.1L824.6 873.3L820.9 875.9L817.9 879.0L817.8 883.6L817.5 885.8", 83.6, 1.491, 0.018, 58.4],
    [2, "M817.5 885.8L815.7 890.0L813.3 893.9L811.0 897.8L808.8 901.8L806.6 905.8L804.5 909.9L802.0 913.7", 79.9, 1.509, 0.015, 48.2],
    [2, "M802.0 913.7L799.7 917.5", 65.6, 1.524, 0.012, 42.5],
    [2, "M799.7 917.5L796.9 921.2", 53.9, 1.527, 0.012, 41.5],
    [2, "M858.9 833.1L860.5 837.2L863.5 840.5L867.5 842.6", 60.3, 1.62, 0.014, 32.2],
    [2, "M867.5 842.6L872.0 842.8", 47.3, 1.634, 0.012, 29.5],
    [2, "M872.0 842.8L876.5 842.6", 39.2, 1.638, 0.012, 28.1],
    [2, "M876.5 842.6L880.8 841.1", 32.6, 1.643, 0.012, 26.8],
    [2, "M880.8 841.1L884.5 838.7L887.8 835.5L891.0 832.3L894.2 829.2L897.4 826.0L900.6 822.8L903.8 819.5L907.0 816.4", 26.7, 1.647, 0.018, 20.9],
    [2, "M907.0 816.4L910.4 813.3L913.7 810.4L917.1 807.3L921.0 805.1L923.8 801.5L926.9 798.3L930.4 795.5L933.9 792.7", 27.3, 1.665, 0.013, 17.1],
    [2, "M933.9 792.7L937.5 789.8L941.0 787.0L944.6 784.3L948.3 781.6L951.9 779.0L955.7 776.5L959.5 774.0L963.3 771.6", 31.2, 1.679, 0.016, 17.6],
    [2, "M963.3 771.6L967.6 770.4L969.8 771.0", 31.2, 1.694, 0.012, 21.3],
    [2, "M969.8 771.0L971.7 772.1", 25.6, 1.7, 0.012, 22.7],
    [2, "M971.7 772.1L973.4 773.6", 21.3, 1.702, 0.012, 23.5],
    [2, "M973.4 773.6L974.9 775.2", 16.2, 1.705, 0.012, 24.4],
    [2, "M974.9 775.2L975.4 773.6", 13.7, 1.707, 0.012, 25.3],
    [2, "M975.4 773.6L975.4 771.4", 19.3, 1.709, 0.012, 26.3],
    [2, "M975.4 771.4L975.7 769.1", 25.0, 1.711, 0.012, 27.3],
    [2, "M975.7 769.1L976.5 767.0", 29.8, 1.713, 0.012, 28.3],
    [2, "M976.5 767.0L979.6 763.9", 36.2, 1.715, 0.012, 30.6],
    [2, "M979.6 763.9L983.8 762.2L988.3 761.5", 43.8, 1.72, 0.012, 33.9],
    [2, "M988.3 761.5L992.8 761.4L995.0 761.4", 52.7, 1.729, 0.012, 36.7],
    [2, "M995.0 761.4L999.5 761.9L1004.0 762.8", 66.2, 1.733, 0.012, 39.5],
    [2, "M1004.0 762.8L1008.2 764.2L1012.7 765.0", 80.1, 1.738, 0.012, 42.9],
    [2, "M1012.7 765.0L1017.2 765.1L1021.8 765.1L1026.0 764.0L1029.5 761.1L1032.7 757.8L1035.9 754.6", 88.4, 1.742, 0.023, 52.6],
    [2, "M1035.9 754.6L1038.1 751.3L1036.0 755.2L1034.5 756.9", 75.7, 1.766, 0.012, 58.5],
    [2, "M1034.5 756.9L1031.2 760.1L1028.0 763.3L1024.8 766.5L1021.7 769.7L1019.2 773.5L1018.0 777.8L1016.5 782.1L1014.9 786.3", 88.4, 1.776, 0.019, 58.3],
    [2, "M1014.9 786.3L1013.0 790.4L1011.0 794.4L1009.1 798.5L1008.3 803.0L1008.3 807.4", 83.0, 1.795, 0.014, 50.6],
    [2, "M1008.3 807.4L1008.8 811.9L1009.7 813.9", 67.9, 1.809, 0.012, 49.2],
    [2, "M1009.7 813.9L1012.7 817.3", 56.1, 1.816, 0.012, 48.6],
    [2, "M1012.7 817.3L1015.9 820.5", 44.6, 1.82, 0.012, 48.2],
    [2, "M1015.9 820.5L1017.5 822.1", 33.1, 1.825, 0.012, 48.0],
    [2, "M1017.5 822.1L1014.5 820.2", 36.8, 1.827, 0.012, 47.7],
    [2, "M1014.5 820.2L1010.0 819.6", 47.1, 1.831, 0.012, 47.5],
    [2, "M1010.0 819.6L1005.6 819.6", 56.8, 1.835, 0.012, 47.3],
    [2, "M1005.6 819.6L1001.0 819.7L998.8 820.4", 70.4, 1.839, 0.012, 47.2],
    [2, "M998.8 820.4L995.2 823.0L992.0 826.2L989.1 829.6L986.7 833.4L984.4 837.4L982.2 841.3L979.9 845.2L977.7 849.1", 78.2, 1.845, 0.02, 48.3],
    [2, "M977.7 849.1L975.7 853.2L973.7 857.2L971.6 861.2L969.7 865.3L968.1 869.5L967.2 873.9L967.2 878.5L967.2 880.7", 77.0, 1.865, 0.019, 49.5],
    [2, "M967.2 880.7L968.7 885.0L970.1 886.7", 63.2, 1.884, 0.012, 46.4],
    [2, "M970.1 886.7L973.0 890.1", 49.6, 1.89, 0.012, 44.5],
    [2, "M973.0 890.1L969.2 891.3L967.0 891.6", 51.6, 1.895, 0.012, 42.8],
    [2, "M967.0 891.6L963.2 893.9L960.0 897.2", 63.2, 1.901, 0.012, 38.5],
    [2, "M960.0 897.2L957.7 901.0L957.5 905.5L957.5 910.1L958.0 914.6", 64.6, 1.91, 0.016, 32.1],
    [2, "M958.0 914.6L959.2 918.9L959.6 921.1", 53.5, 1.927, 0.012, 27.3],
    [2, "M959.6 921.1L959.8 925.6", 43.8, 1.931, 0.012, 25.3],
    [2, "M959.8 925.6L959.8 930.2", 33.7, 1.934, 0.012, 24.4],
    [2, "M959.8 930.2L959.8 932.4", 23.2, 1.938, 0.012, 23.9],
    [3, "M1281.0 758.4L1281.0 753.9", 37.2, 2.149, 0.012, 21.7],
    [3, "M1281.0 753.9L1280.1 749.5L1277.5 745.9L1273.9 743.1L1270.1 740.7L1268.0 739.8", 40.3, 2.154, 0.02, 22.1],
    [3, "M1268.0 739.8L1263.8 738.3L1259.4 737.3L1254.9 736.7L1250.4 736.7L1245.9 736.7L1241.4 736.7L1236.8 736.7L1232.3 736.7", 35.1, 2.174, 0.021, 24.5],
    [3, "M1232.3 736.7L1227.9 737.4L1223.7 739.0L1219.4 740.1L1215.1 741.5L1212.9 742.2", 41.7, 2.195, 0.012, 27.3],
    [3, "M1212.9 742.2L1208.7 743.6L1204.5 745.3L1200.3 747.1L1196.3 749.0L1192.2 751.0L1188.3 753.2", 51.0, 2.204, 0.012, 30.9],
    [3, "M1188.3 753.2L1184.4 755.5L1180.6 757.8L1176.8 760.4L1172.8 762.4L1168.3 762.8L1163.9 762.2", 55.1, 2.215, 0.015, 36.3],
    [3, "M1163.9 762.2L1161.4 764.7L1161.4 767.0", 49.1, 2.23, 0.012, 39.2],
    [3, "M1161.4 767.0L1160.5 771.4L1157.6 774.9", 59.9, 2.236, 0.012, 40.7],
    [3, "M1157.6 774.9L1154.5 778.0L1151.3 781.2L1148.1 784.4L1144.9 787.6L1141.7 790.8L1138.6 794.1L1135.6 797.4L1132.7 800.9", 66.7, 2.242, 0.014, 44.0],
    [3, "M1132.7 800.9L1129.7 804.3L1126.9 807.8L1124.2 811.4L1121.3 814.8L1118.1 818.1L1115.0 821.3L1111.2 823.7L1106.7 824.1", 69.6, 2.256, 0.019, 47.5],
    [3, "M1106.7 824.1L1103.4 825.7L1104.7 830.0L1104.7 832.2", 63.2, 2.275, 0.012, 50.2],
    [3, "M1104.7 832.2L1104.7 836.7L1104.2 841.2L1102.4 845.4L1100.3 849.3", 77.2, 2.285, 0.012, 51.6],
    [3, "M1100.3 849.3L1098.4 853.5L1096.5 857.6L1094.7 861.7L1093.2 865.9L1091.8 870.2L1090.6 874.6L1089.7 878.9L1087.5 882.9", 78.2, 2.295, 0.017, 50.9],
    [3, "M1087.5 882.9L1084.4 886.2L1081.1 889.3L1077.1 891.3L1074.9 891.3", 78.2, 2.312, 0.014, 51.4],
    [3, "M1074.9 891.3L1070.3 891.3", 62.7, 2.326, 0.012, 49.2],
    [3, "M1070.3 891.3L1066.1 891.8", 51.4, 2.33, 0.012, 48.7],
    [3, "M1066.1 891.8L1068.9 895.1", 50.4, 2.335, 0.012, 48.5],
    [3, "M1068.9 895.1L1072.1 898.4L1073.7 899.9", 65.4, 2.339, 0.012, 48.5],
    [3, "M1073.7 899.9L1076.8 903.1L1079.1 907.0L1079.3 911.5L1079.3 916.1", 78.2, 2.346, 0.016, 48.4],
    [3, "M1079.3 916.1L1079.3 920.5", 59.2, 2.362, 0.012, 46.9],
    [3, "M1079.3 920.5L1079.3 917.0L1079.4 914.8", 62.3, 2.367, 0.012, 45.9],
    [3, "M1079.4 914.8L1081.1 910.7L1082.6 909.0", 75.1, 2.372, 0.012, 44.3],
    [3, "M1082.6 909.0L1085.8 905.7L1089.4 903.2L1093.8 902.5L1098.3 902.5L1102.7 903.5L1104.5 904.8", 78.2, 2.379, 0.025, 40.3],
    [3, "M1104.5 904.8L1107.8 907.9", 62.5, 2.404, 0.012, 36.3],
    [3, "M1107.8 907.9L1111.0 911.1", 51.0, 2.407, 0.012, 35.6],
    [3, "M1111.0 911.1L1114.2 914.3", 39.5, 2.41, 0.012, 35.1],
    [3, "M1114.2 914.3L1115.8 915.9", 28.3, 2.414, 0.012, 34.6],
    [3, "M1115.8 915.9L1117.3 917.5", 22.6, 2.416, 0.012, 34.1],
    [3, "M1117.3 917.5L1118.9 919.2", 17.0, 2.418, 0.012, 33.4],
    [3, "M1118.9 919.2L1118.4 918.1", 14.3, 2.42, 0.012, 32.6],
    [3, "M1118.4 918.1L1117.5 916.1", 20.1, 2.421, 0.012, 31.8],
    [3, "M1117.5 916.1L1116.8 914.0", 25.6, 2.424, 0.012, 30.9],
    [3, "M1116.8 914.0L1116.6 911.7", 30.4, 2.426, 0.012, 30.0],
    [3, "M1116.6 911.7L1117.1 907.2", 40.1, 2.428, 0.012, 28.2],
    [3, "M1117.1 907.2L1119.5 903.5L1123.2 901.0L1127.5 899.6L1131.8 898.2", 45.2, 2.433, 0.014, 22.8],
    [3, "M1131.8 898.2L1135.9 896.4L1139.8 894.1L1143.6 891.6L1145.5 890.4", 36.8, 2.447, 0.012, 19.6],
    [3, "M1145.5 890.4L1149.1 887.7L1152.9 885.4L1157.3 884.8", 31.0, 2.454, 0.012, 20.4],
    [3, "M1157.3 884.8L1159.4 885.6", 22.3, 2.463, 0.012, 19.9],
    [3, "M1159.4 885.6L1161.2 886.6", 17.0, 2.465, 0.012, 19.6],
    [3, "M1161.2 886.6L1160.1 884.7", 17.4, 2.467, 0.012, 19.2],
    [3, "M1160.1 884.7L1159.4 882.5", 22.6, 2.469, 0.012, 18.8],
    [3, "M1159.4 882.5L1161.1 878.5", 28.1, 2.47, 0.012, 18.2],
    [3, "M1161.1 878.5L1164.4 875.3L1167.7 872.4L1171.0 869.2L1174.4 866.2L1177.7 863.2L1180.9 860.0L1184.1 856.7L1187.2 853.6", 28.1, 2.474, 0.015, 17.8],
    [3, "M1187.2 853.6L1190.4 850.4L1193.6 847.3L1197.3 844.6L1201.4 842.8", 31.6, 2.489, 0.012, 20.3],
    [3, "M1201.4 842.8L1205.8 842.0L1208.1 842.2", 40.3, 2.501, 0.012, 21.9],
    [3, "M1208.1 842.2L1212.0 844.3L1214.3 848.1L1214.0 852.6L1211.3 856.1", 44.6, 2.508, 0.018, 26.5],
    [3, "M1211.3 856.1L1207.2 857.7", 35.5, 2.526, 0.012, 30.8],
    [3, "M1207.2 857.7L1204.9 857.7", 26.9, 2.53, 0.012, 31.7],
    [3, "M1204.9 857.7L1208.0 857.7", 28.9, 2.533, 0.012, 33.5],
    [3, "M1208.0 857.7L1212.5 857.7", 39.7, 2.536, 0.012, 35.2],
    [3, "M1212.5 857.7L1216.9 856.8", 50.0, 2.54, 0.012, 37.0],
    [3, "M1216.9 856.8L1220.4 854.1L1222.0 852.4", 62.5, 2.545, 0.012, 38.5],
    [3, "M1222.0 852.4L1224.5 848.7L1224.9 846.5", 72.4, 2.552, 0.012, 40.5],
    [3, "M1264.5 798.0L1262.7 802.1L1259.8 805.6L1257.1 809.2L1254.4 812.9L1251.7 816.6L1248.9 820.2L1246.2 823.9L1244.9 825.7", 81.9, 2.648, 0.017, 56.8],
    [3, "M1244.9 825.7L1242.2 829.3L1239.4 833.0L1236.7 836.6L1234.1 840.4L1232.5 844.6L1232.0 849.1L1230.2 853.2L1229.2 855.2", 87.3, 2.665, 0.014, 58.8],
    [3, "M1229.2 855.2L1227.8 859.6L1226.1 863.8L1224.3 868.0L1222.5 872.2L1220.8 876.4L1219.3 880.7L1218.1 885.1L1217.2 887.1", 80.5, 2.68, 0.013, 55.5],
    [3, "M1217.2 887.1L1214.3 890.7L1211.7 894.4", 74.1, 2.693, 0.012, 48.4],
    [3, "M1211.7 894.4L1213.3 898.5L1215.2 902.6L1215.2 907.2L1215.2 911.7L1215.5 916.2L1216.0 918.4", 68.3, 2.698, 0.014, 41.5],
    [3, "M1216.0 918.4L1217.2 922.9L1219.1 927.0", 56.1, 2.712, 0.012, 33.9],
    [3, "M1219.1 927.0L1221.8 930.6", 44.0, 2.721, 0.012, 31.2],
    [3, "M1221.8 930.6L1224.9 933.9", 35.7, 2.725, 0.012, 29.5],
    [4, "M1475.2 759.1L1473.8 754.9L1471.1 751.3L1467.9 748.1L1464.4 745.2L1462.4 744.0", 38.6, 2.939, 0.021, 24.6],
    [4, "M1462.4 744.0L1458.4 742.2L1454.0 740.9L1449.6 740.1L1445.1 739.7L1440.5 739.7L1438.3 739.7", 37.4, 2.959, 0.019, 27.4],
    [4, "M1438.3 739.7L1433.7 739.8L1429.3 740.6L1425.0 741.9", 45.6, 2.979, 0.012, 32.5],
    [4, "M1425.0 741.9L1420.7 743.4L1416.7 745.4L1412.7 747.6", 55.7, 2.987, 0.012, 37.0],
    [4, "M1412.7 747.6L1408.9 749.8L1405.2 752.5L1401.8 755.5", 67.1, 2.994, 0.012, 42.8],
    [4, "M1401.8 755.5L1398.6 758.7L1395.2 761.7L1390.9 763.1L1389.3 767.0L1389.0 771.5L1387.5 775.8", 81.7, 3.0, 0.015, 51.2],
    [4, "M1387.5 775.8L1385.7 779.9L1384.2 784.1L1382.9 788.5L1381.7 792.8L1380.6 797.2L1379.7 801.6L1378.8 806.0L1378.1 810.5", 86.9, 3.015, 0.014, 59.3],
    [4, "M1378.1 810.5L1377.5 815.0L1377.0 819.5L1376.5 824.0L1376.0 828.4L1375.5 832.9L1373.9 837.2L1373.3 841.6L1373.6 846.1", 86.5, 3.028, 0.014, 60.2],
    [4, "M1373.6 846.1L1373.6 850.6L1373.4 855.2L1373.0 859.7L1372.6 864.1L1372.1 868.6L1371.7 873.1L1371.0 877.6L1370.3 882.1", 79.7, 3.042, 0.013, 55.0],
    [4, "M1370.3 882.1L1369.6 886.5L1368.7 891.0L1367.7 895.4L1366.9 899.8L1366.7 904.3L1364.7 908.3L1361.7 911.7L1360.4 913.4", 72.2, 3.055, 0.016, 45.8],
    [4, "M1360.4 913.4L1357.5 917.0L1354.4 920.2L1351.2 923.5", 59.5, 3.072, 0.012, 37.3],
    [4, "M1351.2 923.5L1348.0 926.7L1346.5 928.3", 49.3, 3.078, 0.012, 34.4],
    [4, "M1346.5 928.3L1343.0 930.9L1338.6 930.2L1334.1 930.2L1329.6 930.2L1325.1 929.9L1320.8 928.7L1316.6 926.9L1312.7 924.6", 40.1, 3.082, 0.03, 27.7],
    [4, "M1312.7 924.6L1309.1 922.0L1305.6 919.0L1302.5 915.8L1299.6 912.2", 34.5, 3.112, 0.016, 22.0],
];
const SUB_INK = [
    [0, "M525.8 1067.6L523.6 1066.9L521.6 1065.9L520.6 1065.4", 10.5, 3.438, 0.012, 3.6],
    [0, "M520.6 1065.4L518.7 1064.1L517.0 1062.6L515.4 1061.0L514.0 1059.2L513.4 1058.3", 15.8, 3.443, 0.012, 4.6],
    [0, "M513.4 1058.3L512.4 1056.3L511.6 1054.1L511.0 1051.9L510.4 1049.8L508.8 1048.3L510.1 1046.6L510.4 1044.4L510.4 1042.2L510.7 1039.9L511.0 1037.7L511.5 1035.5L512.1 1033.3L512.9 1031.1L513.7 1029.0L514.6 1027.0L515.6 1024.9L515.9 1022.7L517.6 1021.3L519.2 1019.7L520.6 1017.9L522.2 1016.3L523.8 1014.7L525.4 1013.2L527.2 1011.7L529.0 1010.4L529.9 1009.7", 19.5, 3.45, 0.024, 7.7],
    [0, "M529.9 1009.7L531.8 1008.4L533.8 1007.3L535.7 1006.2L537.8 1005.1L539.8 1004.2L541.9 1003.3L544.0 1002.5L546.2 1001.8L547.3 1001.7", 12.5, 3.474, 0.012, 3.8],
    [0, "M547.3 1001.7L549.4 1000.9L551.5 1000.2L553.7 999.6L555.9 999.1L558.1 998.6L560.3 998.2L562.6 997.9L564.8 997.5L567.1 997.4L569.3 997.2L570.5 997.1", 11.0, 3.481, 0.012, 3.1],
    [0, "M570.5 997.1L572.7 997.0L575.0 997.0L577.3 997.0L579.5 997.1L581.7 997.5L583.9 998.0", 16.7, 3.489, 0.012, 5.1],
    [0, "M583.9 998.0L586.1 997.5L588.0 998.7L590.0 999.6L592.3 999.4L594.4 998.6L596.5 997.8L598.6 997.0L599.7 996.7", 19.8, 3.494, 0.012, 5.0],
    [0, "M599.7 996.7L601.9 996.1L604.1 995.9", 12.2, 3.502, 0.012, 4.6],
    [0, "M604.1 995.9L606.4 995.9L608.7 995.9L610.9 995.5L613.2 995.2", 8.8, 3.505, 0.012, 4.0],
    [0, "M590.0 1001.9L588.8 1003.8L588.2 1005.9L587.5 1008.1L586.7 1010.2L585.9 1012.3L585.0 1014.4L584.1 1016.4L583.3 1018.5L582.4 1020.6L581.5 1022.7L580.7 1024.8L579.8 1026.8L579.0 1028.9L578.1 1031.0L577.3 1033.1L576.3 1035.1L575.4 1037.2L574.7 1039.3L573.8 1041.4L573.0 1043.5L572.2 1045.6L571.3 1047.7L570.4 1049.7L569.6 1051.8L568.7 1053.9L567.9 1056.0L567.0 1058.1L566.2 1060.2L565.3 1062.2L564.5 1064.3L563.6 1066.4L562.7 1068.5L561.8 1070.5L560.9 1072.6L559.9 1074.6L559.0 1076.7", 22.8, 3.55, 0.033, 9.6],
    [0, "M559.0 1076.7L558.0 1078.7L557.0 1080.7L555.9 1082.7L554.8 1084.6L553.7 1086.6L552.6 1088.6L551.4 1090.5L550.2 1092.4L549.0 1094.3L547.8 1096.2L546.5 1098.0L545.2 1099.8L543.8 1101.6L542.4 1103.4L541.0 1105.1L539.5 1106.8L538.0 1108.5L536.5 1110.2L535.0 1111.8L533.8 1113.8L533.4 1114.8", 21.0, 3.583, 0.016, 8.6],
    [0, "M533.4 1114.8L531.3 1115.5L529.5 1116.7L527.7 1118.1L525.9 1119.5L524.1 1120.8L522.2 1122.1L520.3 1123.3L518.3 1124.4L516.4 1125.5L514.3 1126.4L512.3 1127.3L510.2 1128.2L508.0 1128.9L505.9 1129.6L503.8 1130.3L501.6 1130.7L499.3 1131.1L497.1 1131.4L494.9 1131.6L492.6 1131.8L490.4 1131.9L488.1 1131.9L485.9 1131.8L483.6 1131.6L481.4 1131.1L479.2 1130.7L477.0 1130.0L474.9 1129.3L472.8 1128.4L470.8 1127.4L468.9 1126.3L467.0 1125.0L465.3 1123.6L463.6 1122.0L462.1 1120.4L461.4 1119.5", 16.4, 3.599, 0.03, 4.0],
    [0, "M461.4 1119.5L460.2 1117.6L459.0 1115.7L458.0 1113.7L456.5 1112.0L456.2 1109.8L456.3 1107.6L456.1 1105.3L455.9 1103.1L456.1 1100.9L456.3 1098.6L456.6 1096.4L457.1 1094.2L457.3 1092.0L456.4 1089.9L458.1 1088.7L459.5 1087.0L460.6 1085.0L461.8 1083.1L463.1 1081.2L464.4 1079.5L465.9 1077.8L467.6 1076.2L469.3 1074.7L470.0 1073.9", 19.5, 3.629, 0.024, 7.5],
    [0, "M470.0 1073.9L471.8 1072.6L473.8 1071.5L475.8 1070.4L477.8 1069.3L479.8 1068.5L481.9 1067.7", 12.3, 3.653, 0.012, 3.8],
    [0, "M481.9 1067.7L484.1 1067.0L486.2 1066.1", 8.8, 3.661, 0.012, 2.7],
    [1, "M608.7 1021.3L611.0 1021.3L613.3 1021.3L615.7 1021.6L617.9 1022.2", 11.1, 3.749, 0.012, 3.7],
    [1, "M617.9 1022.2L620.1 1022.9L622.3 1023.9", 16.5, 3.752, 0.012, 4.1],
    [1, "M622.3 1023.9L624.3 1024.9L626.6 1025.3L628.8 1024.5L630.9 1023.5L633.1 1022.6L634.2 1022.3", 18.5, 3.753, 0.012, 4.2],
    [1, "M634.2 1022.3L636.5 1021.7L638.7 1021.2L641.1 1020.9L642.2 1020.9", 11.4, 3.756, 0.012, 3.7],
    [1, "M642.2 1020.9L644.5 1021.3", 7.6, 3.759, 0.012, 2.7],
    [1, "M626.6 1022.8L626.5 1025.1L626.4 1026.2", 21.7, 3.779, 0.012, 7.3],
    [1, "M626.4 1026.2L626.2 1028.4L626.2 1030.7L626.2 1033.0L626.2 1035.2L626.2 1037.5L626.2 1039.8L626.2 1042.0L626.2 1044.3L626.2 1046.6L626.2 1048.8L626.2 1051.1L626.2 1053.4L626.2 1055.6L626.2 1057.9L626.4 1060.2L626.6 1062.4L627.0 1064.6L627.4 1066.9L628.1 1069.0L628.9 1071.1L629.9 1073.1L631.1 1075.1L632.4 1076.9L633.8 1078.7L634.9 1080.7L635.7 1081.4", 21.7, 3.782, 0.024, 8.8],
    [1, "M635.7 1081.4L637.8 1082.0L639.8 1083.2L641.7 1084.3L643.8 1085.2L645.9 1086.0L648.1 1086.6L650.3 1087.2L652.5 1087.6L654.8 1087.9L656.9 1088.5L659.1 1088.2L661.4 1088.2L663.6 1087.9L665.9 1087.7L668.1 1087.3L670.3 1086.8L672.5 1086.2L674.6 1085.4L676.7 1084.5L678.8 1083.7L680.5 1082.3L682.3 1080.8L684.0 1079.3L685.5 1077.7L687.0 1076.0L688.2 1074.1L689.3 1072.1L690.3 1070.0L691.0 1067.9L691.6 1065.7L691.9 1063.5L692.4 1061.3L692.7 1059.0L692.7 1056.8L692.7 1054.5L692.7 1053.4", 16.0, 3.806, 0.032, 4.2],
    [1, "M692.7 1053.4L692.7 1051.1L692.7 1048.8L692.7 1046.6L692.7 1044.3L692.7 1042.0L692.7 1039.8L692.7 1037.5L692.7 1035.2L692.7 1033.0L692.7 1030.7L692.7 1028.4L692.7 1026.2L692.4 1023.9L692.3 1022.8", 18.8, 3.838, 0.013, 5.0],
    [1, "M676.6 1021.3L679.0 1021.3L681.4 1021.3L683.7 1021.6L686.0 1022.1", 11.1, 3.891, 0.012, 2.9],
    [1, "M686.0 1022.1L688.3 1022.9L690.5 1023.8L692.8 1024.2L695.0 1023.6L697.2 1022.6L699.5 1022.0", 15.8, 3.894, 0.012, 3.4],
    [1, "M699.5 1022.0L701.8 1021.4L704.1 1021.0L706.4 1020.9", 10.4, 3.897, 0.012, 3.0],
    [1, "M706.4 1020.9L708.8 1021.3", 7.7, 3.899, 0.012, 2.4],
    [2, "M807.4 1043.7L806.8 1041.5L806.4 1039.3L806.2 1038.2", 11.1, 3.965, 0.012, 3.5],
    [2, "M806.2 1038.2L805.7 1036.0L805.1 1033.8L804.6 1031.7L804.4 1030.5", 17.0, 3.969, 0.012, 3.9],
    [2, "M804.4 1030.5L805.1 1028.4L805.1 1028.0L803.1 1028.9L801.0 1028.1L799.1 1026.9L797.1 1025.8L795.1 1024.9L793.0 1024.0", 17.0, 3.975, 0.013, 4.4],
    [2, "M793.0 1024.0L790.9 1023.2L788.7 1022.6L786.6 1022.0L784.4 1021.5L782.2 1021.0L779.9 1020.7L777.7 1020.6L775.4 1020.6L773.2 1020.6L770.9 1020.6L768.7 1020.6L766.4 1020.8L764.2 1021.1L762.0 1021.5L759.8 1021.9L757.6 1022.3L755.4 1022.9L753.3 1023.7L751.3 1024.7L749.2 1025.5L747.1 1026.2L745.1 1027.2", 13.6, 3.988, 0.018, 3.3],
    [2, "M745.1 1027.2L743.1 1028.4L741.2 1029.6L739.5 1031.0L737.8 1032.6L736.3 1034.2L734.7 1035.8L733.3 1037.6L732.1 1039.4L731.0 1041.4L730.1 1043.5L729.5 1045.7L729.2 1047.9L728.6 1050.1L728.2 1052.3L728.2 1054.5L728.2 1056.8L728.4 1059.0L728.7 1061.3L729.3 1063.4L729.7 1065.6L730.6 1067.7L731.9 1069.5L733.1 1071.4L734.4 1073.3L735.9 1075.0L737.5 1076.5L739.3 1078.0L741.0 1079.4L742.8 1080.7L744.8 1081.8L746.6 1083.2L747.6 1083.7", 19.9, 4.006, 0.029, 9.0],
    [2, "M747.6 1083.7L749.8 1084.3L751.8 1085.2L754.0 1085.8L756.2 1086.5L758.3 1087.1L760.5 1087.6L762.7 1087.9L765.0 1088.2L767.2 1088.5L769.4 1088.9L771.7 1088.9L773.9 1088.9L776.2 1089.0L778.4 1088.7L780.7 1088.5L782.9 1088.4L785.1 1087.9L787.4 1087.6L789.6 1087.1L791.7 1086.4", 14.2, 4.036, 0.017, 3.8],
    [2, "M791.7 1086.4L793.9 1085.8L796.0 1085.0L797.9 1083.9L799.5 1082.3L801.4 1081.0L802.9 1079.3L804.1 1077.5L805.3 1075.5L805.9 1074.6", 16.9, 4.052, 0.012, 4.4],
    [2, "M805.9 1074.6L806.9 1072.6L808.0 1070.6L809.0 1068.6", 11.2, 4.064, 0.012, 3.6],
    [2, "M809.0 1068.6L809.6 1067.6", 8.2, 4.068, 0.012, 3.3],
    [3, "M829.8 1021.3L832.2 1021.3L834.5 1021.3L836.9 1021.6L838.0 1021.9", 10.1, 4.153, 0.012, 2.9],
    [3, "M838.0 1021.9L840.3 1022.5L842.5 1023.5", 15.3, 4.156, 0.012, 3.4],
    [3, "M842.5 1023.5L844.7 1024.4L847.0 1024.3L849.2 1023.3L851.4 1022.4L852.5 1022.0", 16.4, 4.157, 0.012, 3.5],
    [3, "M852.5 1022.0L854.8 1021.5L857.2 1021.0L858.3 1020.9", 10.6, 4.16, 0.012, 3.2],
    [3, "M858.3 1020.9L860.7 1020.9L861.9 1020.9", 7.6, 4.161, 0.012, 2.6],
    [3, "M845.5 1022.8L845.5 1025.1L845.5 1027.4L845.5 1029.7L845.5 1032.0L845.5 1034.3L845.5 1036.6L845.5 1038.9L845.5 1041.2L845.5 1043.5L845.5 1045.8L845.5 1048.1L845.7 1050.3L845.8 1052.6L845.8 1054.9L845.8 1057.2L845.8 1059.5L845.8 1061.8L845.8 1064.1L845.8 1066.4L845.8 1068.7L845.8 1071.0L845.8 1073.3L845.7 1075.6L845.5 1077.9L845.5 1080.2L845.5 1082.4L845.5 1083.6", 21.3, 4.182, 0.021, 8.3],
    [3, "M845.5 1083.6L845.5 1085.9L845.5 1087.0", 21.3, 4.203, 0.012, 6.2],
    [3, "M829.8 1088.5L832.2 1088.5L834.6 1088.3L836.9 1087.8L838.1 1087.5", 10.1, 4.245, 0.012, 3.1],
    [3, "M838.1 1087.5L840.4 1086.8L842.5 1085.8", 15.7, 4.248, 0.012, 3.5],
    [3, "M842.5 1085.8L844.7 1084.7L847.0 1084.8L849.2 1085.8L851.3 1086.9L852.4 1087.3", 16.6, 4.249, 0.012, 3.6],
    [3, "M852.4 1087.3L854.8 1087.9L857.1 1088.3", 11.0, 4.252, 0.012, 3.3],
    [3, "M857.1 1088.3L859.5 1088.5L861.9 1088.5", 8.1, 4.253, 0.012, 2.7],
    [3, "M901.5 1021.3L903.8 1021.3L906.2 1021.3L908.5 1021.7L909.6 1022.0", 10.3, 4.274, 0.012, 3.1],
    [3, "M909.6 1022.0L911.8 1022.6L913.9 1023.6", 15.6, 4.277, 0.012, 3.5],
    [3, "M913.9 1023.6L916.1 1024.5L918.3 1024.2L920.4 1023.2L922.6 1022.3L923.7 1022.0", 16.4, 4.278, 0.012, 3.5],
    [3, "M923.7 1022.0L926.0 1021.4L928.3 1021.0L929.4 1020.9", 10.6, 4.281, 0.012, 3.2],
    [3, "M929.4 1020.9L931.7 1021.0L932.9 1021.3", 7.7, 4.282, 0.012, 2.6],
    [3, "M917.2 1022.8L917.0 1025.1L916.8 1027.4L916.8 1029.7L916.8 1032.0L916.8 1034.3L916.8 1036.6L916.8 1038.9L916.8 1041.1L916.8 1043.4L916.8 1045.7L916.8 1048.0L916.8 1050.3L916.8 1052.6L916.8 1054.9L916.8 1057.2L916.8 1059.5L916.8 1061.8L916.8 1064.1L916.8 1066.4L916.8 1068.7L916.8 1071.0L916.8 1073.3L916.8 1075.6L916.8 1077.9L916.8 1080.2L916.8 1082.5L917.1 1084.8L917.2 1087.0", 20.9, 4.303, 0.023, 9.0],
    [3, "M901.5 1088.5L903.8 1088.5L906.2 1088.2L908.5 1087.7L909.6 1087.4", 10.9, 4.366, 0.012, 3.3],
    [3, "M909.6 1087.4L911.8 1086.7L913.9 1085.7L915.0 1085.1", 16.6, 4.369, 0.012, 3.7],
    [3, "M915.0 1085.1L917.2 1084.5L919.4 1085.4L921.5 1086.4L923.6 1087.3", 16.6, 4.37, 0.012, 3.7],
    [3, "M923.6 1087.3L925.9 1087.9L928.2 1088.2L929.4 1088.2", 11.1, 4.373, 0.012, 3.3],
    [3, "M929.4 1088.2L931.7 1088.3L932.9 1088.5", 7.7, 4.374, 0.012, 2.7],
    [3, "M850.0 1052.7L852.3 1052.7L854.6 1052.7L856.9 1052.7L859.2 1052.7L861.5 1052.7L863.8 1052.7L866.1 1052.7L868.4 1052.7L870.7 1052.7L873.0 1052.7L875.3 1052.7L877.7 1052.7L880.0 1052.7L882.3 1052.7L884.6 1052.7L886.9 1052.7L889.2 1052.7L891.5 1052.7L893.8 1052.7L896.1 1052.7L898.4 1052.7L900.7 1052.7L903.1 1052.7L905.4 1052.7L907.7 1052.7L910.0 1052.7L912.3 1052.7L913.4 1052.7", 13.2, 4.395, 0.022, 4.5],
    [4, "M967.2 1022.8L967.6 1025.1L968.0 1027.3L968.0 1029.6L968.0 1031.9L968.0 1034.2L968.0 1036.5L968.0 1038.8L968.0 1041.1L968.0 1043.4L968.0 1045.7L968.0 1048.0L968.0 1050.3L968.0 1052.6L968.0 1054.9L968.0 1057.2L968.0 1059.5L968.0 1061.8L968.0 1064.1L968.0 1066.4L968.0 1068.7L968.0 1071.0L968.0 1073.3L968.0 1075.6L968.0 1077.9L968.0 1080.2L967.9 1082.5L967.4 1084.8L967.2 1087.0", 20.7, 4.502, 0.024, 8.3],
    [4, "M953.0 1021.3L955.3 1021.0L957.6 1021.3L959.8 1021.7L960.9 1022.0", 10.5, 4.566, 0.012, 2.7],
    [4, "M960.9 1022.0L963.1 1022.6L965.2 1023.6L967.3 1024.5L969.6 1024.4L971.7 1023.5L973.8 1022.7L976.1 1022.2L978.4 1022.1L980.6 1022.1L982.9 1022.1L985.2 1022.1L987.5 1022.1L989.8 1022.1L992.1 1022.1L994.4 1022.1L996.7 1022.1L999.0 1022.1L1001.3 1022.1L1003.6 1022.1L1005.9 1022.1L1008.2 1022.1L1010.5 1022.1L1012.8 1022.1L1015.1 1022.3L1017.3 1022.4L1019.6 1022.3L1021.0 1024.0L1022.1 1026.0L1022.6 1028.3L1023.0 1030.5L1023.2 1031.7", 14.6, 4.572, 0.031, 4.0],
    [4, "M1023.2 1031.7L1023.3 1034.0L1023.3 1036.2", 9.6, 4.603, 0.012, 3.0],
    [4, "M971.7 1052.7L974.0 1052.7L976.3 1052.7L978.7 1052.7L981.0 1052.7L983.3 1052.7L985.6 1052.7L987.9 1052.7L990.2 1052.7L992.5 1052.7L994.8 1052.7L997.2 1052.7L999.5 1052.7L1001.8 1052.7L1004.1 1052.7L1006.4 1052.6L1008.3 1051.3L1009.4 1049.3L1010.2 1047.1L1010.5 1046.0", 13.5, 4.646, 0.02, 4.0],
    [4, "M1010.5 1046.0L1010.6 1043.7", 9.5, 4.666, 0.012, 2.9],
    [4, "M1010.6 1043.7L1010.5 1046.1L1010.2 1047.2", 10.8, 4.707, 0.012, 3.3],
    [4, "M1010.2 1047.2L1009.3 1049.5L1008.3 1051.7", 15.9, 4.709, 0.012, 3.8],
    [4, "M1008.3 1051.7L1008.3 1054.0L1009.2 1056.2L1010.2 1058.4", 15.9, 4.71, 0.012, 3.8],
    [4, "M1010.2 1058.4L1010.8 1060.8L1010.6 1063.1", 10.8, 4.712, 0.012, 3.0],
    [4, "M953.0 1088.5L955.3 1088.4L957.6 1088.1L959.8 1087.7L961.0 1087.4", 11.1, 4.734, 0.012, 3.3],
    [4, "M961.0 1087.4L963.1 1086.7L965.2 1085.7L967.2 1084.7L969.5 1084.8L971.6 1085.6L973.7 1086.4L976.0 1086.8L978.3 1087.0L980.5 1087.0L982.8 1087.0L985.1 1087.0L987.4 1087.0L989.7 1087.0L992.0 1087.0L994.3 1087.0L996.6 1087.0L998.9 1087.0L1001.2 1087.0L1003.5 1087.0L1005.8 1087.0L1008.0 1087.0L1010.3 1087.1L1012.6 1087.1L1014.8 1086.5L1017.1 1086.2L1019.3 1085.5L1021.1 1084.2L1022.6 1082.5L1023.9 1080.6L1025.0 1078.6L1025.5 1077.5", 15.6, 4.74, 0.029, 4.2],
    [4, "M1025.5 1077.5L1026.5 1075.5L1027.4 1073.4L1027.9 1072.3", 10.3, 4.769, 0.012, 3.2],
    [4, "M1027.9 1072.3L1028.5 1071.4", 7.7, 4.772, 0.012, 3.0],
    [5, "M1046.4 1021.3L1048.8 1021.3L1051.2 1021.3L1053.5 1021.7L1054.7 1021.9", 10.1, 4.857, 0.012, 3.4],
    [5, "M1054.7 1021.9L1057.0 1022.6L1059.2 1023.5", 15.3, 4.86, 0.012, 3.8],
    [5, "M1059.2 1023.5L1061.3 1024.5L1063.6 1024.9L1065.8 1024.0L1068.0 1023.0L1070.2 1022.3", 16.9, 4.861, 0.012, 3.8],
    [5, "M1070.2 1022.3L1072.5 1021.8L1074.9 1021.3L1077.2 1021.0L1078.4 1021.0", 11.3, 4.864, 0.012, 3.5],
    [5, "M1078.4 1021.0L1080.8 1021.3", 8.3, 4.866, 0.012, 2.7],
    [5, "M1062.8 1022.8L1063.0 1025.1L1063.1 1026.2", 21.7, 4.887, 0.012, 7.2],
    [5, "M1063.1 1026.2L1063.2 1028.5L1063.2 1030.8L1063.2 1033.1L1063.2 1035.3L1063.2 1037.6L1063.2 1039.9L1063.2 1042.2L1063.2 1044.5L1063.2 1046.8L1063.2 1049.0L1063.2 1051.3L1063.2 1053.6L1063.2 1055.9L1063.2 1058.2L1063.2 1060.5L1063.2 1062.7L1063.2 1065.0L1063.2 1067.3L1063.2 1069.6L1063.2 1071.9L1063.2 1074.2L1063.2 1076.4L1063.2 1078.7L1063.0 1081.0L1062.8 1083.3L1062.8 1085.5", 21.7, 4.889, 0.02, 9.0],
    [5, "M1047.2 1088.5L1049.4 1088.4L1051.7 1088.1L1053.9 1087.6L1055.0 1087.3", 11.0, 4.949, 0.012, 3.3],
    [5, "M1055.0 1087.3L1057.2 1086.5L1059.2 1085.5", 16.4, 4.955, 0.012, 3.7],
    [5, "M1059.2 1085.5L1061.2 1084.5L1063.5 1084.2L1065.6 1084.9L1067.7 1085.8L1069.9 1086.5L1072.1 1086.9L1074.4 1087.0L1076.7 1087.0L1079.0 1087.0L1081.3 1087.0L1083.6 1087.0L1085.8 1087.0L1088.1 1087.0L1090.4 1087.0L1092.7 1087.0L1095.0 1087.0L1097.3 1087.0L1099.6 1087.0L1101.8 1087.0L1104.1 1087.0L1106.4 1086.8L1108.7 1087.0L1110.8 1086.3L1113.0 1085.6L1115.0 1084.7L1116.6 1083.0L1118.0 1081.2L1119.1 1079.2L1120.0 1077.1L1120.5 1076.1", 16.4, 4.957, 0.028, 4.3],
    [5, "M1120.5 1076.1L1121.5 1074.0L1122.4 1071.9L1123.4 1069.9", 10.3, 4.985, 0.012, 3.4],
    [6, "M1138.3 1021.3L1140.6 1020.9L1143.0 1021.1L1145.3 1021.5L1147.6 1022.1", 11.1, 5.074, 0.012, 3.4],
    [6, "M1147.6 1022.1L1149.8 1022.9L1151.9 1023.8", 16.5, 5.077, 0.012, 3.9],
    [6, "M1151.9 1023.8L1154.1 1024.7L1156.4 1025.0L1158.7 1024.3L1160.9 1023.4L1163.0 1022.5L1164.2 1022.1", 18.2, 5.078, 0.012, 4.0],
    [6, "M1164.2 1022.1L1166.4 1021.6L1168.7 1021.0L1171.1 1020.9", 11.0, 5.081, 0.012, 3.5],
    [6, "M1171.1 1020.9L1173.4 1021.3", 7.6, 5.083, 0.012, 2.8],
    [6, "M1156.2 1022.8L1156.1 1025.1L1156.0 1026.2", 21.9, 5.104, 0.012, 7.2],
    [6, "M1156.0 1026.2L1155.8 1028.5L1155.8 1030.8L1155.8 1033.1L1155.8 1035.4L1155.8 1037.7L1155.8 1040.0L1155.8 1042.3L1155.8 1044.6L1155.8 1046.9L1155.8 1049.2L1155.8 1051.5L1155.8 1053.8L1155.8 1056.1L1155.8 1058.4L1155.8 1060.7L1155.8 1063.0L1155.8 1065.3L1155.8 1067.5L1155.8 1069.8L1155.8 1072.1L1155.8 1074.4L1155.8 1076.7L1155.8 1079.0L1155.8 1081.3L1156.0 1083.6L1156.2 1085.9L1156.2 1087.0", 21.9, 5.106, 0.021, 9.0],
    [6, "M1138.3 1088.5L1140.7 1088.5L1143.0 1088.2L1145.3 1087.8L1147.6 1087.3", 11.2, 5.167, 0.012, 3.8],
    [6, "M1147.6 1087.3L1149.8 1086.5L1152.0 1085.6", 16.7, 5.17, 0.012, 4.1],
    [6, "M1152.0 1085.6L1154.1 1084.6L1156.4 1084.2L1158.6 1085.1L1160.7 1086.1L1163.0 1086.9L1164.1 1087.2", 18.5, 5.171, 0.012, 4.2],
    [6, "M1164.1 1087.2L1166.4 1087.8L1168.7 1088.2L1169.9 1088.4", 11.2, 5.174, 0.012, 4.0],
    [6, "M1169.9 1088.4L1172.2 1088.5L1173.4 1088.5", 7.7, 5.176, 0.012, 3.4],
    [6, "M1226.4 1021.3L1224.1 1021.0L1221.8 1021.2L1219.5 1021.5L1217.2 1022.0", 10.3, 5.197, 0.012, 2.8],
    [6, "M1217.2 1022.0L1214.9 1022.5L1212.6 1023.1L1210.3 1023.6", 15.0, 5.199, 0.012, 3.2],
    [6, "M1210.3 1023.6L1208.0 1023.6L1206.0 1022.6L1203.8 1021.6", 15.0, 5.201, 0.012, 3.1],
    [6, "M1203.8 1021.6L1201.5 1021.1L1199.2 1021.0L1198.1 1021.3", 9.1, 5.203, 0.012, 2.7],
    [6, "M1206.3 1025.8L1205.5 1027.9L1203.9 1029.6L1202.2 1031.2L1200.5 1032.7L1198.8 1034.3L1197.0 1035.7L1195.3 1037.3L1193.5 1038.8L1191.7 1040.3L1190.0 1041.8L1188.2 1043.3L1186.5 1044.8L1184.6 1046.1L1183.6 1048.1L1182.4 1050.1L1180.4 1051.1L1178.2 1052.0L1176.4 1053.4L1174.6 1054.9L1172.9 1056.4L1171.2 1057.9L1169.4 1059.4L1167.6 1060.9L1165.9 1062.4L1164.1 1063.9L1162.4 1065.4L1161.4 1066.1", 13.3, 5.225, 0.025, 4.2],
    [6, "M1182.4 1051.2L1184.1 1052.6L1185.7 1054.4L1187.1 1056.2L1188.5 1058.0L1189.9 1059.8L1191.4 1061.6L1192.8 1063.4L1194.2 1065.2L1195.7 1066.9L1197.1 1068.7L1198.6 1070.5L1200.1 1072.2L1201.7 1073.9L1203.2 1075.6L1204.7 1077.3L1206.4 1078.9L1208.0 1080.6L1209.6 1082.2L1211.4 1083.6L1213.3 1084.9L1215.3 1086.1L1217.4 1087.0L1218.5 1087.2", 19.0, 5.29, 0.02, 8.2],
    [6, "M1218.5 1087.2L1220.7 1087.9L1222.9 1088.6L1224.0 1088.8", 12.3, 5.31, 0.012, 4.4],
    [6, "M1224.0 1088.8L1226.3 1088.9L1228.6 1088.8L1230.9 1088.5L1233.2 1088.5", 8.8, 5.313, 0.012, 3.3],
    [7, "M1284.0 1028.8L1282.8 1030.8L1281.6 1032.8L1280.4 1034.7L1279.2 1036.7L1277.9 1038.6L1276.7 1040.6L1275.4 1042.5L1274.2 1044.5L1273.0 1046.4L1271.8 1048.4L1270.6 1050.4L1269.3 1052.3L1268.1 1054.3L1266.8 1056.2L1265.6 1058.2L1264.5 1060.2L1263.5 1062.3L1262.1 1064.1L1260.8 1066.0L1259.5 1068.0L1258.3 1069.9L1257.1 1071.9L1255.9 1073.9L1254.7 1075.9L1253.6 1077.9L1252.5 1079.9L1251.4 1081.9L1249.6 1083.3", 12.6, 5.403, 0.024, 3.8],
    [7, "M1236.1 1088.5L1238.5 1088.3L1240.9 1087.9L1243.3 1087.4", 11.2, 5.467, 0.012, 3.2],
    [7, "M1243.3 1087.4L1245.6 1086.7L1247.8 1085.8L1250.2 1085.2L1252.4 1086.0L1254.6 1087.1L1255.7 1087.5", 15.8, 5.469, 0.012, 3.4],
    [7, "M1255.7 1087.5L1258.1 1088.0L1260.5 1088.4", 10.3, 5.472, 0.012, 3.1],
    [7, "M1260.5 1088.4L1262.9 1088.5L1265.3 1088.5", 7.6, 5.474, 0.012, 2.6],
    [7, "M1272.8 1021.3L1275.0 1020.9L1277.3 1021.1L1279.5 1021.4L1281.7 1021.9", 10.1, 5.495, 0.012, 3.5],
    [7, "M1281.7 1021.9L1284.0 1022.5L1286.2 1022.7L1287.1 1023.3", 15.1, 5.502, 0.012, 4.6],
    [7, "M1287.1 1023.3L1288.2 1025.3L1289.6 1027.1L1291.0 1028.9L1292.2 1030.8L1293.4 1032.8L1294.6 1034.7L1295.8 1036.7L1297.0 1038.6L1298.2 1040.5L1299.4 1042.5L1300.6 1044.4L1301.8 1046.3L1303.0 1048.3L1304.2 1050.2L1305.4 1052.2L1306.7 1054.0L1307.8 1056.0L1309.0 1058.0L1310.1 1060.0L1311.3 1061.9L1312.6 1063.8L1313.8 1065.7L1315.0 1067.7L1316.2 1069.6L1317.4 1071.6L1318.6 1073.5L1319.7 1075.5L1320.8 1077.5L1321.9 1079.5L1323.0 1081.5L1324.7 1083.0L1325.8 1083.3", 20.9, 5.505, 0.027, 8.5],
    [7, "M1310.8 1088.5L1313.2 1088.4L1315.5 1088.0L1317.7 1087.4", 10.7, 5.572, 0.012, 3.8],
    [7, "M1317.7 1087.4L1319.9 1086.4L1320.8 1085.8", 15.8, 5.575, 0.012, 4.1],
    [7, "M1320.8 1085.8L1322.8 1084.5L1325.1 1084.3L1327.3 1085.1L1329.4 1086.1L1331.5 1087.0", 18.5, 5.576, 0.012, 4.2],
    [7, "M1331.5 1087.0L1333.8 1087.6L1336.1 1088.1", 12.2, 5.579, 0.012, 4.0],
    [7, "M1336.1 1088.1L1338.4 1088.4L1340.7 1088.5", 8.7, 5.58, 0.012, 3.4],
    [7, "M1264.5 1063.1L1266.8 1063.1L1269.1 1063.1L1271.4 1063.1L1273.7 1063.1L1276.0 1063.1L1278.3 1063.1L1280.6 1063.1L1282.9 1063.1L1285.2 1063.1L1287.5 1063.1L1289.8 1063.1L1292.1 1063.1L1294.4 1063.1L1296.7 1063.1L1299.0 1063.1L1301.3 1063.1L1303.6 1063.1L1305.9 1063.1L1308.2 1062.9L1309.4 1063.1", 12.1, 5.601, 0.016, 3.8],
];
// Nib: a thin tip runs ahead of the full stroke, so the line swells like ink from a fountain pen.
const NIB = [[0.35, 0.036], [0.7, 0.018], [1, 0]];
const FULL = [[1, 0]];
function Letters({ id, shapes, ink, nib, className }) {
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: shapes.map((_, li) => ((0, jsx_runtime_1.jsx)("g", { clipPath: `url(#${id}-${li})`, className: className, children: nib.map(([scale, lead]) => ink.filter((b) => b[0] === li).map((b, i) => ((0, jsx_runtime_1.jsx)("path", { d: b[1], pathLength: 1, strokeWidth: scale === 1 ? b[2] : +(b[5] * scale).toFixed(1), style: { "--d": `${Math.max(0, b[3] - lead).toFixed(3)}s`, "--t": `${b[4]}s` } }, `${scale}-${i}`)))) }, li))) }));
}
function Schriftzug({ className }) {
    return ((0, jsx_runtime_1.jsxs)("svg", { className: `schriftzug${className ? ` ${className}` : ""}`, viewBox: "307 604 1186 534", role: "img", "aria-label": lib_site_ts_js_1.SITE_NAME, focusable: "false", children: [(0, jsx_runtime_1.jsxs)("defs", { children: [exports.NAME.map((d, i) => (0, jsx_runtime_1.jsx)("clipPath", { id: `sz-n-${i}`, children: (0, jsx_runtime_1.jsx)("path", { d: d }) }, `n${i}`)), SUB.map((d, i) => (0, jsx_runtime_1.jsx)("clipPath", { id: `sz-s-${i}`, children: (0, jsx_runtime_1.jsx)("path", { d: d }) }, `s${i}`))] }), (0, jsx_runtime_1.jsx)(Letters, { id: "sz-n", shapes: exports.NAME, ink: exports.NAME_INK, nib: NIB, className: "schriftzug__ink schriftzug__ink--name" }), (0, jsx_runtime_1.jsx)(Letters, { id: "sz-s", shapes: SUB, ink: SUB_INK, nib: FULL, className: "schriftzug__ink schriftzug__ink--sub" })] }));
}

};
__m["components_ThemeToggle_tsx.js"]=function(module,exports,require){"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeToggle = ThemeToggle;
const jsx_runtime_1 = require("jsx.js");
const react_1 = require("compat.js");
/** Hell/Dunkel. Standard ist hell. Die Wahl liegt nur in localStorage dieses Geräts (kein Cookie, kein Server). */
function ThemeToggle({ darkLabel, lightLabel }) {
    const [dark, setDark] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => setDark(document.documentElement.dataset.theme === "dark"), []);
    const flip = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.dataset.theme = next ? "dark" : "light";
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        }
        catch { /* privater Modus: Wahl gilt nur bis zum Neuladen */ }
    };
    return ((0, jsx_runtime_1.jsxs)("button", { type: "button", className: "theme", "aria-pressed": dark, "aria-label": dark ? lightLabel : darkLabel, onClick: flip, children: [(0, jsx_runtime_1.jsx)("span", { className: "i-moon", children: (0, jsx_runtime_1.jsx)("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)("path", { d: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" }) }) }), (0, jsx_runtime_1.jsx)("span", { className: "i-sun", children: (0, jsx_runtime_1.jsxs)("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true", children: [(0, jsx_runtime_1.jsx)("circle", { cx: "12", cy: "12", r: "4" }), (0, jsx_runtime_1.jsx)("path", { d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" })] }) })] }));
}

};
__m["components_cv_CvSheet_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tags = Tags;
exports.useCvSheet = useCvSheet;
const jsx_runtime_1 = require("jsx.js");
// Blatt für eine Station oder einen Ort: am Mac von rechts, auf dem Handy von unten. Immer mit Zurück-Knopf unten.
// Aufbau einer Station: ein Titelbild (wenn vorhanden), kleines Logo, dann Text. Keine weiteren Bilder.
const link_js_1 = __importDefault(require("link.js"));
const react_1 = require("compat.js");
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
const lib_cv_shared_ts_js_1 = require("lib_cv_shared_ts.js");
const components_cv_LogoTile_tsx_js_1 = require("components_cv_LogoTile_tsx.js");
function Tags({ e, t }) {
    return ((0, jsx_runtime_1.jsxs)("span", { className: "cv-tags", children: [e.now ? (0, jsx_runtime_1.jsx)("span", { className: "cv-tag cv-tag--now", children: t.now }) : null, e.tags.map((x) => (0, jsx_runtime_1.jsx)("span", { className: "cv-tag", children: x }, x))] }));
}
function Station({ e, t }) {
    return ((0, jsx_runtime_1.jsxs)("article", { className: "st-detail", "aria-labelledby": `sheet-h-${e.id}`, children: [e.photo ? ((0, jsx_runtime_1.jsx)("figure", { className: "cover", children: (0, jsx_runtime_1.jsx)("img", { src: `${lib_cv_shared_ts_js_1.MEDIA}/fotos/${e.photo.file}`, alt: e.photo.alt, style: e.photo.focus ? { objectPosition: e.photo.focus } : undefined }) })) : (0, jsx_runtime_1.jsx)("div", { className: "cover cover--plain", "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("div", { className: "cover__logo", children: (0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.LogoTile, { e: e }) }), (0, jsx_runtime_1.jsxs)("p", { className: "cv-label", children: [e.date, e.place ? ` · ${e.place}` : ""] }), (0, jsx_runtime_1.jsx)("h2", { id: `sheet-h-${e.id}`, children: e.title }), (0, jsx_runtime_1.jsx)("p", { className: "st-detail__org", children: e.org }), (0, jsx_runtime_1.jsx)(Tags, { e: e, t: t }), (0, jsx_runtime_1.jsxs)("div", { className: "why", children: [(0, jsx_runtime_1.jsx)("p", { className: "cv-label", children: t.why }), (0, jsx_runtime_1.jsx)("p", { children: e.why })] }), e.text.map((p, i) => (0, jsx_runtime_1.jsx)("p", { className: "st-detail__p", children: p }, i)), e.points.length ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h3", { children: t.did }), (0, jsx_runtime_1.jsx)("ul", { className: "pts", children: e.points.map((p, i) => (0, jsx_runtime_1.jsx)("li", { children: p }, i)) })] })) : null, e.links.length ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h3", { children: t.more }), (0, jsx_runtime_1.jsx)("p", { className: "cv-links", children: e.links.map((l) => (0, jsx_runtime_1.jsxs)("a", { className: "cv-chip", href: l.url, target: "_blank", rel: "noopener noreferrer", children: [l.label, " ", (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u2197" })] }, l.url)) })] })) : null] }));
}
function Place({ p, list, t, lang, onOpen, onShowPlace }) {
    return ((0, jsx_runtime_1.jsxs)("section", { "aria-labelledby": `sheet-h-${p.key}`, children: [(0, jsx_runtime_1.jsx)("p", { className: "cv-label", children: p.when }), (0, jsx_runtime_1.jsx)("h2", { id: `sheet-h-${p.key}`, children: p.name }), (0, jsx_runtime_1.jsx)("p", { className: "st-detail__org", children: p.what }), list.length ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("ul", { className: "plist", children: list.map((e) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)("button", { type: "button", className: "plist__row", onClick: () => onOpen(e.id), children: [(0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.LogoTile, { e: e, size: "sm" }), (0, jsx_runtime_1.jsxs)("span", { className: "plist__t", children: [(0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: e.date }), (0, jsx_runtime_1.jsx)("span", { className: "plist__title", children: e.title })] }), (0, jsx_runtime_1.jsx)("span", { className: "cv-go", "aria-hidden": "true", children: "\u2192" })] }) }, e.id))) }), (0, jsx_runtime_1.jsx)("p", { className: "plist__more", children: onShowPlace
                            ? (0, jsx_runtime_1.jsx)("button", { type: "button", className: "btn btn--primary", onClick: () => onShowPlace(p.key), children: t.showInCv })
                            : (0, jsx_runtime_1.jsx)(link_js_1.default, { className: "btn btn--primary", href: `${(0, i18n_config_ts_js_1.localePath)(lang, "/projects/")}?ort=${p.key}`, children: t.showInCv }) })] })) : (0, jsx_runtime_1.jsx)("p", { className: "plist__none", children: t.noStations })] }));
}
/** Ein Blatt mit Stapel (Ort → Station). Gibt die Funktionen zum Öffnen und das Element zurück. */
function useCvSheet({ entries, places, t, lang, onShowPlace, syncHash }) {
    const [stack, setStack] = (0, react_1.useState)([]);
    const ref = (0, react_1.useRef)(null);
    const opener = (0, react_1.useRef)(null);
    const top = stack[stack.length - 1];
    const close = (0, react_1.useCallback)(() => {
        setStack([]);
        if (syncHash && location.hash)
            history.replaceState(null, "", location.pathname + location.search);
    }, [syncHash]);
    const push = (0, react_1.useCallback)((it) => {
        if (!ref.current?.open)
            opener.current = document.activeElement;
        setStack((s) => [...s, it]);
        if (syncHash && it.kind === "station")
            history.replaceState(null, "", `#${it.id}`);
    }, [syncHash]);
    const openStation = (0, react_1.useCallback)((id) => push({ kind: "station", id }), [push]);
    const openPlace = (0, react_1.useCallback)((key) => push({ kind: "place", key }), [push]);
    const back = () => setStack((s) => s.slice(0, -1));
    (0, react_1.useEffect)(() => {
        const d = ref.current;
        if (!d)
            return;
        if (top && !d.open) {
            d.showModal();
            document.documentElement.classList.add("sheet-open");
        }
        if (!top && d.open) {
            d.close();
            document.documentElement.classList.remove("sheet-open");
            opener.current?.focus?.();
        }
        d.querySelector(".sheet__p")?.scrollTo?.(0, 0);
    }, [top]);
    (0, react_1.useEffect)(() => {
        if (!syncHash)
            return;
        const id = decodeURIComponent(location.hash.slice(1));
        if (id && entries.some((e) => e.id === id))
            setStack([{ kind: "station", id }]);
    }, [entries, syncHash]);
    const prev = stack[stack.length - 2];
    const prevName = prev?.kind === "place" ? places.find((p) => p.key === prev.key)?.name : prev ? entries.find((e) => e.id === prev.id)?.title : undefined;
    const entry = top?.kind === "station" ? entries.find((e) => e.id === top.id) : undefined;
    const place = top?.kind === "place" ? places.find((p) => p.key === top.key) : undefined;
    const sheet = ((0, jsx_runtime_1.jsx)("dialog", { ref: ref, className: "sheet", "aria-label": entry?.title ?? place?.name ?? t.station, onCancel: (ev) => { ev.preventDefault(); close(); }, onClick: (ev) => {
            if (ev.target === ref.current)
                close();
        }, children: (0, jsx_runtime_1.jsxs)("div", { className: "sheet__p", children: [(0, jsx_runtime_1.jsxs)("div", { className: "sheet__top", children: [(0, jsx_runtime_1.jsx)("span", { className: "sheet__grab", "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: place ? t.place : t.station }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "sheet__x", onClick: close, "aria-label": t.close, children: (0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) }) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "sheet__body", children: [entry ? (0, jsx_runtime_1.jsx)(Station, { e: entry, t: t }) : null, place ? (0, jsx_runtime_1.jsx)(Place, { p: place, list: entries.filter((e) => e.loc === place.key), t: t, lang: lang, onOpen: openStation, onShowPlace: onShowPlace ? (k) => { close(); onShowPlace(k); } : undefined }) : null] }), (0, jsx_runtime_1.jsx)("div", { className: "sheet__back", children: (0, jsx_runtime_1.jsxs)("button", { type: "button", className: "btn", onClick: stack.length > 1 ? back : close, children: ["\u2039 ", prevName ? t.backTo.replace("{name}", prevName) : t.back] }) })] }) }));
    return { sheet, openStation, openPlace, close };
}

};
__m["components_cv_HomeProjects_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeProjects = HomeProjects;
const jsx_runtime_1 = require("jsx.js");
// Startseite: oben nur die aktuellen Projekte als kompakte Knöpfe (führen auf /projects/ und öffnen dort das Blatt),
// darunter die letzten Stationen als Karten mit Foto. Keine große Bühne, damit die Startseite kurz bleibt.
const link_js_1 = __importDefault(require("link.js"));
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
const lib_cv_shared_ts_js_1 = require("lib_cv_shared_ts.js");
const components_cv_CvSheet_tsx_js_1 = require("components_cv_CvSheet_tsx.js");
const components_cv_LogoTile_tsx_js_1 = require("components_cv_LogoTile_tsx.js");
function HomeProjects({ entries, places, t, lang, labels }) {
    const { sheet, openStation } = (0, components_cv_CvSheet_tsx_js_1.useCvSheet)({ entries, places, t, lang });
    const pinned = entries.filter((e) => e.kind === "station" && e.pinned);
    const recent = entries.filter((e) => e.kind === "station" && !e.pinned).slice(0, 6);
    const projects = (0, i18n_config_ts_js_1.localePath)(lang, "/projects/");
    return ((0, jsx_runtime_1.jsxs)("section", { className: "wrap cv-sec home-proj", id: "projekte", "aria-labelledby": "hp-h", children: [(0, jsx_runtime_1.jsx)("p", { className: "cv-pinned", children: labels.eyebrow }), (0, jsx_runtime_1.jsx)("h2", { id: "hp-h", className: "cv-h2", children: labels.title }), pinned.length ? ((0, jsx_runtime_1.jsx)("ul", { className: "home-proj__now", "aria-label": labels.eyebrow, children: pinned.map((e) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { className: "stage__tab", href: `${projects}#${e.id}`, "data-testid": `link-home-pinned-${e.id}`, children: [(0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.LogoTile, { e: e, size: "sm" }), (0, jsx_runtime_1.jsx)("span", { children: e.title })] }) }, e.id))) })) : null, (0, jsx_runtime_1.jsx)("h3", { className: "home-proj__h", children: labels.path }), (0, jsx_runtime_1.jsx)("ul", { className: "cards", children: recent.map((e) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)("a", { className: "card", href: `${projects}#${e.id}`, onClick: (ev) => { ev.preventDefault(); openStation(e.id); }, children: [e.photo ? ((0, jsx_runtime_1.jsx)("span", { className: "card__pic", children: (0, jsx_runtime_1.jsx)("img", { src: `${lib_cv_shared_ts_js_1.MEDIA}/fotos/${e.photo.file}`, alt: "", loading: "lazy", decoding: "async", style: e.photo.focus ? { objectPosition: e.photo.focus } : undefined }) })) : (0, jsx_runtime_1.jsx)("span", { className: "card__pic card__pic--plain", children: (0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.LogoTile, { e: e, size: "lg" }) }), (0, jsx_runtime_1.jsxs)("span", { className: "card__body", children: [(0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: e.date }), (0, jsx_runtime_1.jsx)("span", { className: "card__t", children: e.title }), (0, jsx_runtime_1.jsx)("span", { className: "card__o", children: e.org })] })] }) }, e.id))) }), (0, jsx_runtime_1.jsx)("p", { className: "more", children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { href: projects, "data-testid": "link-home-projects", children: [labels.all, " \u2192"] }) }), sheet] }));
}

};
__m["components_cv_LogoTile_tsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ICONS = void 0;
exports.Icon = Icon;
exports.LogoTile = LogoTile;
const jsx_runtime_1 = require("jsx.js");
// Logo-Feld einer Station: echtes Logo (gleich schwer gemacht über logoBox), sonst ein Linien-Icon, sonst Initialen.
const lib_cv_shared_ts_js_1 = require("lib_cv_shared_ts.js");
// Linien-Icons (24er Raster, 1,6px Strich, runde Enden), passend zum Branding. Rein dekorativ.
exports.ICONS = {
    mic: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7",
    target: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.4v1.2",
    briefcase: "M3.5 8h17v11.5h-17zM9 8V5.5h6V8M3.5 13h17",
    heart: "M12 19.5s-7.5-4.6-7.5-10a4.1 4.1 0 0 1 7.5-2.3 4.1 4.1 0 0 1 7.5 2.3c0 5.4-7.5 10-7.5 10z",
    globe: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z",
    school: "M3 20h18M5 20V10l7-5 7 5v10M10 20v-5h4v5M12 5V2.5h3.5",
    compass: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM15.5 8.5l-2 5-5 2 2-5z",
    exchange: "M4 8.5h14M14.5 5 18 8.5 14.5 12M20 15.5H6M9.5 12 6 15.5 9.5 19",
    cap: "M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5v5",
    book: "M12 6.5c-2-1.5-4.5-2-8-2v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2zM12 6.5v13",
    home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
    pin: "M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21zM12 8.2a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6z",
};
function Icon({ name, className }) {
    return ((0, jsx_runtime_1.jsx)("svg", { className: className, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: (0, jsx_runtime_1.jsx)("path", { d: exports.ICONS[name] ?? exports.ICONS.briefcase }) }));
}
const initials = (t) => t.replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
function LogoTile({ e, size }) {
    const cls = `lt${size ? ` lt--${size}` : ""}`;
    if (e.logo) {
        const box = (0, lib_cv_shared_ts_js_1.logoBox)(e.logo)?.split(" ");
        return ((0, jsx_runtime_1.jsx)("span", { className: `${cls} lt--img`, children: (0, jsx_runtime_1.jsx)("img", { src: `${lib_cv_shared_ts_js_1.MEDIA}/logos/${e.logo}`, alt: "", loading: "lazy", decoding: "async", style: box ? { width: box[0], height: box[1] } : undefined }) }));
    }
    if (e.icon)
        return (0, jsx_runtime_1.jsx)("span", { className: `${cls} lt--ico`, "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)(Icon, { name: e.icon }) });
    return (0, jsx_runtime_1.jsx)("span", { className: cls, "aria-hidden": "true", children: initials(e.org || e.title) });
}

};
__m["components_cv_MapSection_tsx.js"]=function(module,exports,require){"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MapSection = MapSection;
const jsx_runtime_1 = require("jsx.js");
// Orte, an denen ich gelebt habe: Globus (WebGL) mit Ortsliste. Ein Klick zeigt, was ich dort gemacht habe.
// Ohne WebGL steht an derselben Stelle die flache Karte (Winkel-Tripel, Natural Earth).
const react_1 = require("compat.js");
const components_cv_CvSheet_tsx_js_1 = require("components_cv_CvSheet_tsx.js");
const components_cv_LogoTile_tsx_js_1 = require("components_cv_LogoTile_tsx.js");
const components_cv_PlacesGlobe_tsx_js_1 = require("components_cv_PlacesGlobe_tsx.js");
/** So lange dreht sich der Globus zum Ort, bevor das Blatt aufgeht. */
const TURN = 750;
function MapSection({ entries, places, t, lang, world, title, aria }) {
    const { sheet, openPlace } = (0, components_cv_CvSheet_tsx_js_1.useCvSheet)({ entries, places, t, lang });
    const [mode, setMode] = (0, react_1.useState)("wait");
    const globe = (0, react_1.useRef)(null);
    const timer = (0, react_1.useRef)(0);
    (0, react_1.useEffect)(() => () => window.clearTimeout(timer.current), []);
    const turn = (0, react_1.useCallback)((key) => {
        const p = places.find((x) => x.key === key);
        // Neben den Ort gezielt (südlich, zum Atlantik hin): so stehen die Stiele schräg und Aachen und München getrennt.
        if (p) {
            globe.current?.fly({ lat: p.lat - 26, lon: p.lon + (p.lon > -38 ? -14 : 20) }, TURN);
            globe.current?.focus(p);
        }
    }, [places]);
    const open = (0, react_1.useCallback)((key) => {
        window.clearTimeout(timer.current);
        if (!globe.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            turn(key);
            openPlace(key);
            return;
        }
        turn(key);
        timer.current = window.setTimeout(() => openPlace(key), TURN);
    }, [openPlace, turn]);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("section", { className: "home-map", "aria-labelledby": "map-h", children: (0, jsx_runtime_1.jsxs)("div", { className: "wrap home-map__in", children: [(0, jsx_runtime_1.jsx)("h2", { id: "map-h", className: "cv-h2", children: title }), (0, jsx_runtime_1.jsx)("div", { className: `home-map__pic is-${mode}`, children: mode === "flat" ? ((0, jsx_runtime_1.jsxs)("div", { className: "wmap", role: "group", "aria-label": aria, children: [(0, jsx_runtime_1.jsxs)("svg", { viewBox: world.viewBox, "aria-hidden": "true", focusable: "false", children: [(0, jsx_runtime_1.jsx)("path", { className: "wmap__sphere", d: world.sphere }), (0, jsx_runtime_1.jsx)("path", { className: "wmap__grat", d: world.grat })] }), (0, jsx_runtime_1.jsx)("span", { className: "wmap__land", "aria-hidden": "true" }), places.map((p) => ((0, jsx_runtime_1.jsx)("button", { type: "button", className: `pin${p.badge ? " pin--badge" : ""}${p.badge === "now" ? " pin--now" : ""}${p.label === "left" || p.x > 75 ? " pin--left" : ""}${p.label === "none" ? " pin--quiet" : ""}`, style: { left: `${p.x}%`, top: `${p.y}%` }, onClick: () => open(p.key), "aria-label": p.name, children: (0, jsx_runtime_1.jsx)("span", { className: "pin__l", "aria-hidden": "true", children: p.name }) }, p.key)))] })) : ((0, jsx_runtime_1.jsx)(components_cv_PlacesGlobe_tsx_js_1.PlacesGlobe, { places: places, aria: aria, api: globe, onOpen: open, onReady: () => setMode("globe"), onFail: () => setMode("flat") })) }), (0, jsx_runtime_1.jsx)("ul", { className: "places", children: places.map((p) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)("button", { type: "button", className: "places__row", onClick: () => open(p.key), children: [(0, jsx_runtime_1.jsx)("span", { className: "places__i", "aria-hidden": "true", children: p.badge ? (0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.Icon, { name: p.badge === "home" ? "home" : "pin" }) : (0, jsx_runtime_1.jsx)("i", {}) }), (0, jsx_runtime_1.jsxs)("span", { className: "places__n", children: [p.name, p.badge ? (0, jsx_runtime_1.jsx)("small", { children: p.badge === "home" ? t.home : t.now }) : null] }), (0, jsx_runtime_1.jsx)("span", { className: "places__w", children: p.when })] }) }, p.key))) })] }) }), sheet] }));
}

};
__m["components_cv_PlacesGlobe_tsx.js"]=function(module,exports,require){"use strict";
"use client";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlacesGlobe = PlacesGlobe;
const jsx_runtime_1 = require("jsx.js");
// Globus aus Punkten mit den Orten darauf. Die Orte sind echte Knöpfe über der Zeichenfläche: ein kurzer Stiel hebt sie
// von der Kugel ab, so bleiben auch Aachen und München getrennt lesbar. Ziehen dreht, ein Klick öffnet den Ort.
const react_1 = require("compat.js");
const components_cv_LogoTile_tsx_js_1 = require("components_cv_LogoTile_tsx.js");
/** Höhe des Stiels über dem Boden (1 = Boden). Nachbarn bekommen verschiedene Höhen. */
const STEM = { muenchen: 1.2, berkeley: 1.12, aachen: 1.03, madrid: 1.05, juja: 1.07 };
function PlacesGlobe({ places, aria, api, onOpen, onReady, onFail }) {
    const box = (0, react_1.useRef)(null);
    const canvas = (0, react_1.useRef)(null);
    const pins = (0, react_1.useRef)({});
    const stems = (0, react_1.useRef)({});
    const feet = (0, react_1.useRef)({});
    const done = (0, react_1.useRef)({ onReady, onFail });
    done.current = { onReady, onFail };
    (0, react_1.useEffect)(() => {
        const el = box.current, cv = canvas.current;
        if (!el || !cv)
            return;
        let globe = null, gone = false, seen = false, starting = false;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const start = async () => {
            starting = true;
            try {
                const { createGlobe, project } = await Promise.resolve().then(() => __importStar(require("lib_globe_ts.js")));
                if (gone)
                    return;
                const onFrame = (view, shown) => {
                    const half = cv.clientWidth / 2, room = half < 240 ? 4 : 48;
                    for (const p of places) {
                        const foot = project(p, view), head = project(p, view, STEM[p.key] ?? 1.07);
                        const pin = pins.current[p.key], stem = stems.current[p.key], dot = feet.current[p.key];
                        if (!pin || !stem || !dot)
                            continue;
                        const vis = Math.max(0, Math.min(1, (foot.z + 0.02) / 0.12)) * Math.max(0, Math.min(1, (shown - 0.75) / 0.25));
                        const x = half * (1 + head.x), y = half * (1 - head.y), fx = half * (1 + foot.x), fy = half * (1 - foot.y);
                        pin.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
                        pin.style.opacity = vis.toFixed(2);
                        pin.style.visibility = vis < 0.05 ? "hidden" : "visible";
                        // Passt der Name rechts nicht mehr hin (Handy), steht er unter dem Punkt.
                        const name = pin.lastElementChild;
                        pin.classList.toggle("gpin--under", !pin.classList.contains("gpin--left") && x + pin.offsetWidth / 2 + name.offsetWidth + 5 > half * 2 + room);
                        pin.style.zIndex = String(2 + Math.round(foot.z * 10));
                        stem.setAttribute("x1", fx.toFixed(1));
                        stem.setAttribute("y1", fy.toFixed(1));
                        stem.setAttribute("x2", x.toFixed(1));
                        stem.setAttribute("y2", y.toFixed(1));
                        stem.style.opacity = dot.style.opacity = vis.toFixed(2);
                        dot.setAttribute("cx", fx.toFixed(1));
                        dot.setAttribute("cy", fy.toFixed(1));
                    }
                };
                globe = createGlobe(cv, { still, onFrame, onLost: () => { api.current = null; done.current.onFail(); } });
                api.current = globe;
                globe.visible(seen);
                done.current.onReady();
            }
            catch (e) {
                window.__err = String(e && e.stack || e);
                setTimeout(() => { const p = document.createElement("p"); p.textContent = "GLOBE " + window.__err; document.querySelector(".home-map").prepend(p); }, 300);
                if (!gone)
                    done.current.onFail();
            }
        };
        // Erst laden, wenn der Abschnitt fast zu sehen ist; außerhalb des Bildschirms rechnet nichts.
        const near = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !starting) {
                near.disconnect();
                void start();
            }
        }, { rootMargin: "500px" });
        const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; globe?.visible(seen); }, { threshold: 0.12 });
        near.observe(el);
        view.observe(el);
        // Ziehen dreht. Auf dem Handy bleibt senkrechtes Wischen das Scrollen der Seite (touch-action: pan-y).
        let last = null;
        const down = (e) => {
            if (e.button)
                return;
            last = [e.clientX, e.clientY];
        };
        const move = (e) => {
            if (last && globe) {
                const k = 115 / cv.clientWidth, dx = e.clientX - last[0], dy = e.clientY - last[1];
                if (!el.hasPointerCapture(e.pointerId)) {
                    if (Math.hypot(dx, dy) < 5)
                        return;
                    el.setPointerCapture(e.pointerId);
                }
                globe.drag(-dx * k, e.pointerType === "mouse" ? dy * k : 0);
                last = [e.clientX, e.clientY];
            }
            else if (globe && e.pointerType === "mouse") {
                const r = el.getBoundingClientRect();
                globe.lean(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
            }
        };
        const up = () => { last = null; };
        const leave = () => {
            if (!last)
                globe?.lean(0, 0);
        };
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("pointerleave", leave);
        return () => {
            gone = true;
            near.disconnect();
            view.disconnect();
            el.removeEventListener("pointerdown", down);
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerup", up);
            el.removeEventListener("pointercancel", up);
            el.removeEventListener("pointerleave", leave);
            globe?.destroy();
            api.current = null;
        };
    }, [places, api]);
    return ((0, jsx_runtime_1.jsxs)("div", { ref: box, className: "globe", role: "group", "aria-label": aria, children: [(0, jsx_runtime_1.jsx)("canvas", { ref: canvas, "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("svg", { className: "globe__stems", "aria-hidden": "true", focusable: "false", children: places.map((p) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("line", { ref: (n) => { stems.current[p.key] = n; } }), (0, jsx_runtime_1.jsx)("circle", { r: "2.5", ref: (n) => { feet.current[p.key] = n; } })] }, p.key))) }), places.map((p) => ((0, jsx_runtime_1.jsxs)("button", { type: "button", ref: (n) => { pins.current[p.key] = n; }, "aria-label": p.name, onClick: () => onOpen(p.key), className: `gpin${p.badge ? " gpin--badge" : ""}${p.label === "left" || p.key === "aachen" ? " gpin--left" : ""}`, children: [p.badge ? (0, jsx_runtime_1.jsx)(components_cv_LogoTile_tsx_js_1.Icon, { name: p.badge === "home" ? "home" : "pin" }) : null, (0, jsx_runtime_1.jsx)("span", { className: "gpin__l", "aria-hidden": "true", children: p.name })] }, p.key)))] }));
}

};
__m["content.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = exports.getPosts = void 0;
const P = [{ "slug": "just-paying-attention-how-to-understand-human-emotions", "title": "„Einfach Aufmerksamkeit schenken“ – Wie man menschliche Emotionen versteht", "date": "2026-12-03", "summary": "„Einfach Aufmerksamkeit schenken“ – Wie man menschliche Emotionen versteht" }, { "slug": "what-it-means-to-be-an-entrepreneur", "title": "Was es bedeutet, Unternehmer zu sein", "date": "2026-11-16", "summary": "Was es bedeutet, Unternehmer zu sein" }];
const getPosts = () => P.map(p => ({ ...p, date: new Date(p.date) }));
exports.getPosts = getPosts;
const formatDate = (d, l) => d.toLocaleDateString(l, { month: "long", year: "numeric" });
exports.formatDate = formatDate;

};
__m["data_globe_land_json.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = { "n": 40000, "land": "AAAAAAAAAAAAAAAAAAAAAAAAIACEBIAQEBICQkBAAAgIAQEhJISMhJAEEBJCFkhICgkpISsgpAQEgJAREBACQkLICAkIIScg4AQMhYABMnVCBkDMAZkIIQNg6AAcgIABMBAADsBUABkwAwdmZAgciLEDMXBGjszEETgwYwdm5Mic////9////8fMEZg1MxNmxklMi5lnM2smps3ks7iXN9/i3lt9y/bS3lpaS1traW8vraWttbSWltbS1lpay1traS0traWltbSWl9bSWlpaS1traSktraWltLSWltbSUtpaW2traS1traXd/19Zu3tv5/+vvZ3/t/P2V97O/995u29v5++vvJX/v7J2397K3195O29vZe+uvZW3v/J2397K3v97L29vZe3+vZW3u/JW/t7K2l17K29v5eT+vZW3s3JW/t7K2P1bK29n7aT8nZWz8zZS/s7KyPk7KS9n5aXcnZWZc/NS7k7Kypk5KSNn5KTcnZWZc3Nabk7Iypk5KTNn5KTcnZWdM3Na5s7Iy7k7KTtn5PTcnJGfM3NSZs7Iy7k5ITvn5vTMnJCfM3NSds7IyZk5IT9n5vTMnJGTM3Nids7M6Zk5IT9n5tT8nLjbM3Nifs7N6bk5Ibfn5tT8nJmbc3Nybs7N6bk5K7fn5uT8nJvbc3Nybs/N6fk5NTfn5uTcnJvTc3Nabs/N6fk5NTfv5uTcnpvTc3NKbs7Nybk5NTfn5tTcnJvT83NqTs7N6bk5Nafn5vTcnJuTc3Nqbs/Nqbk5Nyfn5PScnJvTc3JqTs7NqTk5Nyfn5NTcnJvTc3Nqbs7JqTk5N6fn5NTcnJNTc3Jqbs/Nqbk5Nafn5NTcnpvTc3JqTs/Jqbk5N6fm5NTcnptTc3JuTs/JqTk5N6fm5NTcjptTc3JuTs3JqTkZN6Pm5NScjpNTc3JuRs3NqRkdN6fm5NycmptTczJuRs3JiRk1J6fmZNycmptTMzJOTs3JiRk1N6fmZNyMmpNTM2puTs3JmRk1JydmZJyMnpNTM2pOTszJGBk1J6dmVJyMntMzM2pOTszoGBk5p6dm1JyMmFMzMnpOTsyoGBk5p+dm1JyMmFExMmJOT8yoGBkxp+bm1JycmFExMmJOTcypOBkxp+bkxJycmFMxMmJOzciJODk1o+bExIyekFMxcmJGzciJOTkxp2LkxIyakBNzcmJOzYnJGTUhp2LExJyakRNzcmpOxcmJGTUhp2LExJyaEZNzckJOxYiJGTUhJmLkhJyaE5MzakJOxYiJOTUhJufkhJyKERMzakpOxIiJOTUjJ+fkhJyKERMzakpOxogJOTUjJ2bkhJyMEVMzakpGzskpOTEjpmbEhJycEVMzYkZMzcgJGTkjpmbEhIyekVMyYkZMzYgJGT0jpmbEhIiekVMyckZMzYgJOT0jpmT0hJiaERMyakZMzegJETUjp2T0hJiaERMyakZMyagJMTUjJmT0hJiaURMyakZMyegJMTUjJmTUhJiS0RMyakZMyagJMTWjJ2TUjJiSURNiakZPyagJMSWjpmTUnJiSURNiSkZNyagpMSWjJsTUnJqSURNiSkZPyag5MSWjJsSUnJqSUxNiSk5Nyak5MSWnJsSUnJqSU1NiSk5NyakpNSWnJsSUnJqSU3NiSk5JiSkpNSWnpsSUnJqSU3NqSk5JiSk5JSWnpMSUnIKSU3NKSk5JiSk5JSWnptSUnIISU3JKSkZJiSk5JSWnppSUnIJSU3JKSk5JKSk5BSWm5rSUnJISU3JKSkZNKSk5BSWmpJSUnJJSUnJKSkzNKSk5BSWmpJSUjJJSUnJKSkzNKSk5BaWm5JSUiIpSUnIKSkzJKSk5BaWk5JSUmIpSUnIKSk1JKSkRBaWk5JSUmJJSUnIKSklJKSkRJaWk5JSUmoJTUnAKSknJKSkRBaWk4BSUmoJSUiJKSknBKSk1BaWkwBSUkoJSUjJKSknBKSk1BaekwJSUkoJSUioKSkmBKSklBaWkYJSUkoJSUipKSkmBKSklBaWkVJSUkgJTUmoKSkmBqSklBaWkUNSUkgJTUkoKSkmBqSklBaSkVNCUkgJTUkoKSEmpKCklBaakkFSUkgJTUkoKSEmpICklBaaklBSQmkJDQkoKSEmpoSAlBYaklBSQmkJBUkoKTEkpqSA1BYaElBSQkkJBQkoKTEkpqSA1hYaElBSYkkJBQGoKDAkpKSAlhYKglFQYklJBQGoKDAkpKSAlhYKA1FQZElJSQGoKDUkpqSAkhYKA1FQYElJSQEoKBQGpqSAkpIKA1BQeAlJTQEgKBQWpKSAkpKaAlBQaAlJTQEgKBQGpKSgEpKaAkBQaAlJTQEhKBQEpKTwEpIaAkBQKAlJTQAhITQEhKTQEpKaAEJQKAlJTWAhIDQEhKRQEpKaAEJQKQkJSSAhIDQGhKAQEhKagEJQSAkJTSAhITQEhKAUEhKaQEJASAkJRSAhITQEhKAUEhKaQEJCaAkJRSAgITWEhKCUEhKKQEJCaAkJRCAgIRSEhICUEhKKQEBCaAkJQCggIRSEhICUFhKKQEBCKQkJQSggIRSEhIAUFhKCUEBCCQkJASggIRSEhIASEhKAUEBCKQkJACgoISSEhIASEhIAUEBCKwkJACggKQSkhIASFhIAUUBCKQkJACAgIQSkgIBSFhIAUFBCCQkJASAgLASmgIBSFhICQUBCCQkJBSAoLASmoIBSFhICQUBACUkBBKAoJASmhIASEhIKQUBACUkJBKCoLASGhIASEhIIQUBYCUlJBKCgJASGhIASkhIIQVBICQkJBCCgJBSGhKBSkpIIQUBYCQkJBCAgJBSGgIBSEpIJQUBIKQkJBCGgJBSGgLBSkhIJQUBIKQkBRCAgJBSGgJBSEhIJQUBIKQkBZKEhJBSGgJBSEgKIQUBIKQkBJKEgJBSGgJBSEgKIQEBIKQkBJKAgBBSGgJBSEgKJQkJIKQkBJKAgBBSGgJBSEgIJQEJIKAkBJKAoBBSGgJBQEgIJQUIIKAkBJKAoABaGgJBUEgJJUVAIKQkBJKAoABaGgABUEgJJUVAAKQkBBKAgABaGoABUEgIJQFAAKAkEBKggABamoABQEgIJQEAAKAlEBKggABamoABQEggJQEAAKQlEBKggABamgABQEogJUEAAKQlEBKAgABaggABSEogJUEAAKUkEBKAhEBaAgABSFogJUEIgKUEEBKAhEBaAgABSEogJQEIgKUEEAKApFBaggABSAggJQEIgKUEEAKAhFBaAgEBWgggJQEIoKQEEAKkBFBaAgEBWgogBQEIoKQFEgKgAFBaAgEBWgggBUAIoKQEEgKkBFBaAgFBWggkBUBAoKQEEgKkAFBaAAFBWAgkBUAAoKQEEoKkAFhagAFBSAgkBUhIoKQAEoKkAFhagIFBSAgkBUhIoKQAEoKEAFhagIFBWAAlBUgAoKUREoKEIFgagIFBWAAlBUgAoKUQEoKAIFhKgAFRSCAlBQhAoKUQEqKkIFpKgAFRSiAlBQhAoIUQEoKgJFpKAIFRSCAnBUBIoIUREqKAYFpKAIFRCCIlBQBAoIQREqKAYFpKAIFBCCAlBUDApIQREqIAYFoKgIFBCCAlBQDApIQREqIAQFoKAIFBCCAlRQDArIQREoIAQF5KAYFJCCAlRADApIQREoIAYFoKAYFJCDIlBADApIQTEoIAYFoKAYFJCCIlRADApAQTEoIAUFoIAYFJCCIlRACApAQTEqIAVFqIAYFJCCIlRACApAATEqIAVFqIAQFICCYlRACopAATEoIAVFoIAQFICCQlRACopAATEoIAVFoIAQFYADQlRAiopAATEoAAVFoIAUFYAiQlBAiopAASEqAAWEoIAUFIACYlAACgpAASEoAAWEoIAUFIACYlAAigpAASkoAAWEoAAUFIACYlAACghBASkqAAWEoAAUFIACQlAACghBASgoAAWEoAAUFIACUlAACghBASgoAgWEoAAUFIICUFAACghBASgoAEWkoAAUEIICUFAACghBASgoAAWgoAAUEIICUFAECghBASggBEWgoAAUEIIiUFAAikhBASggBEWhoAgUEIICUFAAikBBASggBEWgoAgUgYICUEAIikJBESggBAWgoAAUgYICUEAIjkJBESgiBQWgoAAUhYICUEAICkBBASgCBQWgiBAUhYIiUEAICkBBESgCBQWgiBAUgYIiUEQKCkARASgKBQWgiBAUgIIiUBQKCkARASgCBUWgiBQUgCIiUBQKCkARASgCBUWgKBQUgCICUBQKikARSToCRUSgKBQUgCIDUASKikBRKSgCRUSgKBQUgSICUASKiEBRKCgCRQSgCBQUgaISUASKjEBRKCgCRQSgCBQRgaIQUASKCEBRKCgCRQWgCBQRgaIQUASKCEARKCICRSWgCBQRgaJQUASKCEARKCICRSGgCBQRgSJQRASKCkARKCICRaGgCBQRgCJQRASKQkARKCICRaGICBQRgCJQRASOQlARKCICRaCICBQFgCJQRASKQhERKCICRaCICBSFoCJQRASKQBERKApARaCICBSFoCJQRASKQBERKApARaCICBSBIiJQVISKQBERKApARaCICBSBIiJQFISKQBERKApFRaCICBWBIiJQFICKQBERKAJFRKAoCBWBIiJQFIiKQBEQKgJFRKAoCBWBIiBQBIqIQBEQKgJFQKAoCBWBIiBUBIqIQFEQKgJFQKAIFBWBIiBUBIqAQFEQKgJFQKAIFBGBIiBUBIqAQBEQIgJFQKgIFAGBIiBUBIqAQBE4IgJFQKgIFAGBIiBEBIqAUBEoAgJFQKgIFAGBImBEBIqAUBEoAgJFQKgIFAGBIlBEBIqAUBEoAgJFQIgIFAGhIlAEBIqAUBEoAgJFwIgIFAGhIlAEBIqAEBEoAgJFoIgIFAGhIlAEBIqAEREoAkJFoAgIFAEhIlAEBIqAEREoAkJFoAgIFAEjIlAEBIoAERAoAkJEoAgIFAEjIlAEhIpAERAoAkJEoAgIFAEiIFAEhIhAERAoAkZAoAgIFAEiIFAEhIhAERAoAkZAoAgIEYEiIFAEjIBAERAoAkRAoAgIEYEiIFAEjIBAERAgAkRAoAAIEYEiIFAAiIBAARAiAkVAoAAYAYECIEAAiIBAARAiAgVAoAAQAYECIEAEiIBAARACAgVAgAAQAYECIEQECoAAASACAgVAgAAQAIECIAQECoAAASAAAgRAiAgQAAECQAAECIAAASAAAgRACAAQAAECQAAECIAAACAAAgTAAAAQAAEAQAAECIAAACAAAgSAAAAQAAEAQCAECIABACAAAgSAAAgQAAEAQCAECAABACAAAgCAAAgQAAEAQAAECAABACAAAgCAQAgQAAIAQCAEAAABECAAAACAQAgQAAIAQAAEAAABACAABACAQAAAAAIAQAAAAACBAAAABACAAAAAAAIAAAAAAACBAAAABACAAAAAAAIBAAAIAAABAAAABAAAAAAAAAIBAAAIAAABAAAABAAAABAAAAIAAAAIBAAAEAAABAIAABAAAAAgAAAIBAAAAAAABAAAABAIAAAgAAAIAAAAAAAABAAAABAIAAAgAAAIAAAAIAAABEAAABAAAAAAAAAIAAAAIBAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAIAAIAAAAIBAAAAAAABAAAAAAIAAAAAAAIAAAAAAAAFAAAAAAIEAAAAAAIAAAAAAAgAAAAAAAAEAAAAAAIAAAAAAAgAAAAAAAAEAAAAAAIAAAAAAAgAAAAAAAAEAAAAEAIAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAgAAAIAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAABAAAgAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAQAAAACAAAAQgAAAAgBICUgBASEgJASEAJCSkRICSghISUgpISUkJASUFJCSkRICSkpISWgpISUjJASUnJKSkZJCSkJJSWkpJSUjNKSUlpKSk9paSkNpaW1tLSWntLSWjpKS29paS09paX1tJSW3tLSenpLT+v5KT29p6f19Jae3/NTen7Lz+n5OT+v5/f8/J6f9/N7fl7P7/l5P7/v5/f9vN/f9/N6ft/v+/n5vb/n5/38vN7f8/N6ft/P7/n9P7/v9/f+/t/f//v/fy8AEAAAAAAAAAAAAAA=" };

};
__m["data_logos_json.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    "aixtron.svg": [
        80.2,
        27.7
    ],
    "comstruct.svg": [
        32.0,
        53.6
    ],
    "cy.svg": [
        51.3,
        48.8
    ],
    "dsa.svg": [
        87.1,
        35.0
    ],
    "ffi.png": [
        53.6,
        32.0
    ],
    "hr-stiftung.png": [
        46.0,
        70.0
    ],
    "mintec.png": [
        90.0,
        26.0
    ],
    "pius.png": [
        40.0,
        57.0
    ],
    "ritzenhoefer.png": [
        79.2,
        39.9
    ],
    "sdw.svg": [
        82.8,
        35.4
    ],
    "shapely.png": [
        34.7,
        84.0
    ],
    "tajamar.png": [
        26.8,
        65.5
    ],
    "tum.svg": [
        47.8,
        35.9
    ],
    "ucberkeley.svg": [
        85.4,
        37.9
    ]
};

};
__m["data_world_json.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = { "viewBox": "0 0 1000 611", "sphere": "M305.5 611L294.8 607.5L284.2 603.9L273.6 600L263 596L252.5 591.7L242 587.3L231.6 582.7L221.3 577.9L211.1 573L201 567.9L191.1 562.6L181.2 557.1L171.6 551.4L162.1 545.6L152.8 539.6L143.6 533.5L134.7 527.2L125.9 520.7L117.4 514.1L109.1 507.4L101.1 500.5L93.3 493.5L85.7 486.3L78.5 479L71.5 471.6L64.8 464L58.3 456.4L52.2 448.6L46.4 440.8L40.9 432.8L35.8 424.7L30.9 416.6L26.4 408.4L22.2 400.1L18.4 391.7L15 383.3L11.8 374.8L9.1 366.2L6.7 357.6L4.6 349L3 340.3L1.7 331.7L0.7 323L0.2 314.2L0 305.5L0.2 296.8L0.7 288.1L1.7 279.4L3 270.7L4.6 262L6.7 253.4L9.1 244.8L11.8 236.2L15 227.8L18.4 219.3L22.2 210.9L26.4 202.6L30.9 194.4L35.8 186.3L40.9 178.2L46.4 170.2L52.2 162.4L58.3 154.6L64.8 147L71.5 139.4L78.5 132L85.7 124.7L93.3 117.6L101.1 110.5L109.1 103.6L117.4 96.9L125.9 90.3L134.7 83.8L143.6 77.5L152.8 71.4L162.1 65.4L171.6 59.6L181.2 53.9L191.1 48.5L201 43.2L211.1 38L221.3 33.1L231.6 28.3L242 23.7L252.5 19.3L263 15.1L273.6 11L284.2 7.2L294.8 3.5L305.5 0L694.5 0L705.2 3.5L715.8 7.2L726.4 11L737 15.1L747.5 19.3L758 23.7L768.4 28.3L778.7 33.1L788.9 38L799 43.2L808.9 48.5L818.8 53.9L828.4 59.6L837.9 65.4L847.2 71.4L856.4 77.5L865.3 83.8L874.1 90.3L882.6 96.9L890.9 103.6L898.9 110.5L906.7 117.6L914.3 124.7L921.5 132L928.5 139.4L935.2 147L941.7 154.6L947.8 162.4L953.6 170.2L959.1 178.2L964.2 186.3L969.1 194.4L973.6 202.6L977.8 210.9L981.6 219.3L985 227.8L988.2 236.2L990.9 244.8L993.3 253.4L995.4 262L997 270.7L998.3 279.4L999.3 288.1L999.8 296.8L1000 305.5L999.8 314.2L999.3 323L998.3 331.7L997 340.3L995.4 349L993.3 357.6L990.9 366.2L988.2 374.8L985 383.3L981.6 391.7L977.8 400.1L973.6 408.4L969.1 416.6L964.2 424.7L959.1 432.8L953.6 440.8L947.8 448.6L941.7 456.4L935.2 464L928.5 471.6L921.5 479L914.3 486.3L906.7 493.5L898.9 500.5L890.9 507.4L882.6 514.1L874.1 520.7L865.3 527.2L856.4 533.5L847.2 539.6L837.9 545.6L828.4 551.4L818.8 557.1L808.9 562.6L799 567.9L788.9 573L778.7 577.9L768.4 582.7L758 587.3L747.5 591.7L737 596L726.4 600L715.8 603.9L705.2 607.5L694.5 611Z", "grat": "M337.9 611L322.6 604.4L307.6 597.4L292.9 590.1L278.6 582.4L264.6 574.4L251.1 566L238 557.4L225.3 548.4L213.1 539.2L201.4 529.7L190.2 520L179.5 510L169.3 499.9L159.7 489.5L150.5 478.9L142 468.1L134 457.2L126.6 446.1L119.7 434.9L113.4 423.5L107.7 412L102.6 400.5L98.1 388.8L94.2 377L90.9 365.2L88.2 353.4L86.1 341.4L84.5 329.5L83.6 317.5L83.3 305.5L83.6 293.5L84.5 281.5L86.1 269.6L88.2 257.7L90.9 245.8L94.2 234L98.1 222.2L102.6 210.5L107.7 199L113.4 187.5L119.7 176.1L126.6 164.9L134 153.8L142 142.9L150.5 132.1L159.7 121.6L169.3 111.2L179.5 101L190.2 91L201.4 81.3L213.1 71.8L225.3 62.6L238 53.6L251.1 45L264.6 36.6L278.6 28.6L292.9 20.9L307.6 13.6L322.6 6.6L337.9 0M370.3 611L356.7 603.2L343.6 595.1L330.9 586.8L318.7 578.2L307 569.3L295.8 560.2L285 550.9L274.8 541.5L265 531.8L255.7 522L246.9 512L238.5 501.9L230.7 491.6L223.3 481.3L216.3 470.8L209.9 460.2L203.9 449.5L198.3 438.8L193.2 427.9L188.6 417L184.4 406L180.7 395L177.4 383.9L174.5 372.8L172.1 361.6L170.2 350.4L168.6 339.2L167.5 328L166.9 316.8L166.7 305.5L166.9 294.3L167.5 283L168.6 271.8L170.2 260.6L172.1 249.4L174.5 238.2L177.4 227.1L180.7 216L184.4 205L188.6 194L193.2 183.1L198.3 172.3L203.9 161.5L209.9 150.8L216.3 140.2L223.3 129.7L230.7 119.4L238.5 109.1L246.9 99L255.7 89L265 79.2L274.8 69.5L285 60.1L295.8 50.8L307 41.7L318.7 32.9L330.9 24.2L343.6 15.9L356.7 7.8L370.3 0M402.8 611L391.7 602.2L381.2 593.2L371.2 584.1L361.6 574.8L352.5 565.3L343.9 555.7L335.8 546L328 536.2L320.7 526.2L313.8 516.2L307.4 506.1L301.2 496L295.5 485.7L290.2 475.4L285.2 465L280.5 454.6L276.2 444.1L272.3 433.6L268.7 423.1L265.4 412.5L262.4 401.9L259.8 391.2L257.5 380.6L255.5 369.9L253.8 359.2L252.4 348.5L251.4 337.7L250.6 327L250.2 316.3L250 305.5L250.2 294.8L250.6 284L251.4 273.3L252.4 262.5L253.8 251.8L255.5 241.1L257.5 230.4L259.8 219.8L262.4 209.1L265.4 198.5L268.7 187.9L272.3 177.4L276.2 166.9L280.5 156.4L285.2 146L290.2 135.6L295.5 125.3L301.2 115.1L307.4 104.9L313.8 94.8L320.7 84.8L328 74.8L335.8 65L343.9 55.3L352.5 45.7L361.6 36.3L371.2 26.9L381.2 17.8L391.7 8.8L402.8 0M435.2 611L427.4 601.5L420.1 591.8L413.1 582.1L406.6 572.3L400.4 562.4L394.6 552.5L389.2 542.5L384 532.5L379.1 522.4L374.6 512.3L370.3 502.1L366.3 491.9L362.6 481.7L359.1 471.5L355.9 461.2L352.9 450.9L350.1 440.6L347.6 430.3L345.2 419.9L343.1 409.6L341.3 399.2L339.6 388.8L338.1 378.4L336.8 368L335.8 357.6L334.9 347.2L334.2 336.8L333.7 326.4L333.4 315.9L333.3 305.5L333.4 295.1L333.7 284.7L334.2 274.2L334.9 263.8L335.8 253.4L336.8 243L338.1 232.6L339.6 222.2L341.3 211.8L343.1 201.5L345.2 191.1L347.6 180.8L350.1 170.4L352.9 160.1L355.9 149.8L359.1 139.6L362.6 129.3L366.3 119.1L370.3 108.9L374.6 98.8L379.1 88.6L384 78.6L389.2 68.5L394.6 58.5L400.4 48.6L406.6 38.7L413.1 28.9L420.1 19.2L427.4 9.6L435.2 0M467.6 611L463.6 601L459.8 590.9L456.3 580.9L453 570.8L449.8 560.7L446.9 550.6L444.2 540.4L441.6 530.3L439.2 520.1L436.9 509.9L434.8 499.8L432.8 489.6L431 479.4L429.3 469.2L427.7 459L426.2 448.8L424.8 438.6L423.6 428.3L422.5 418.1L421.4 407.9L420.5 397.7L419.7 387.4L419 377.2L418.4 367L417.8 356.7L417.4 346.5L417.1 336.2L416.9 326L416.7 315.7L416.7 305.5L416.7 295.3L416.9 285L417.1 274.8L417.4 264.5L417.8 254.3L418.4 244.1L419 233.8L419.7 223.6L420.5 213.4L421.4 203.1L422.5 192.9L423.6 182.7L424.8 172.5L426.2 162.2L427.7 152L429.3 141.8L431 131.6L432.8 121.4L434.8 111.3L436.9 101.1L439.2 90.9L441.6 80.7L444.2 70.6L446.9 60.5L449.8 50.3L453 40.2L456.3 30.1L459.8 20.1L463.6 10L467.6 0M500 611L500 600.8L500 590.6L500 580.5L500 570.3L500 560.1L500 549.9L500 539.7L500 529.5L500 519.4L500 509.2L500 499L500 488.8L500 478.6L500 468.4L500 458.3L500 448.1L500 437.9L500 427.7L500 417.5L500 407.3L500 397.2L500 387L500 376.8L500 366.6L500 356.4L500 346.2L500 336.1L500 325.9L500 315.7L500 305.5L500 295.3L500 285.1L500 275L500 264.8L500 254.6L500 244.4L500 234.2L500 224L500 213.9L500 203.7L500 193.5L500 183.3L500 173.1L500 162.9L500 152.8L500 142.6L500 132.4L500 122.2L500 112L500 101.8L500 91.7L500 81.5L500 71.3L500 61.1L500 50.9L500 40.7L500 30.6L500 20.4L500 10.2L500 0M532.4 611L536.4 601L540.2 590.9L543.7 580.9L547 570.8L550.2 560.7L553.1 550.6L555.8 540.4L558.4 530.3L560.8 520.1L563.1 509.9L565.2 499.8L567.2 489.6L569 479.4L570.7 469.2L572.3 459L573.8 448.8L575.2 438.6L576.4 428.3L577.5 418.1L578.6 407.9L579.5 397.7L580.3 387.4L581 377.2L581.6 367L582.2 356.7L582.6 346.5L582.9 336.2L583.1 326L583.3 315.7L583.3 305.5L583.3 295.3L583.1 285L582.9 274.8L582.6 264.5L582.2 254.3L581.6 244.1L581 233.8L580.3 223.6L579.5 213.4L578.6 203.1L577.5 192.9L576.4 182.7L575.2 172.5L573.8 162.2L572.3 152L570.7 141.8L569 131.6L567.2 121.4L565.2 111.3L563.1 101.1L560.8 90.9L558.4 80.7L555.8 70.6L553.1 60.5L550.2 50.3L547 40.2L543.7 30.1L540.2 20.1L536.4 10L532.4 0M564.8 611L572.6 601.5L579.9 591.8L586.9 582.1L593.4 572.3L599.6 562.4L605.4 552.5L610.8 542.5L616 532.5L620.9 522.4L625.4 512.3L629.7 502.1L633.7 491.9L637.4 481.7L640.9 471.5L644.1 461.2L647.1 450.9L649.9 440.6L652.4 430.3L654.8 419.9L656.9 409.6L658.7 399.2L660.4 388.8L661.9 378.4L663.2 368L664.2 357.6L665.1 347.2L665.8 336.8L666.3 326.4L666.6 315.9L666.7 305.5L666.6 295.1L666.3 284.7L665.8 274.2L665.1 263.8L664.2 253.4L663.2 243L661.9 232.6L660.4 222.2L658.7 211.8L656.9 201.5L654.8 191.1L652.4 180.8L649.9 170.4L647.1 160.1L644.1 149.8L640.9 139.6L637.4 129.3L633.7 119.1L629.7 108.9L625.4 98.8L620.9 88.6L616 78.6L610.8 68.5L605.4 58.5L599.6 48.6L593.4 38.7L586.9 28.9L579.9 19.2L572.6 9.6L564.8 0M597.2 611L608.3 602.2L618.8 593.2L628.8 584.1L638.4 574.8L647.5 565.3L656.1 555.7L664.2 546L672 536.2L679.3 526.2L686.2 516.2L692.6 506.1L698.8 496L704.5 485.7L709.8 475.4L714.8 465L719.5 454.6L723.8 444.1L727.7 433.6L731.3 423.1L734.6 412.5L737.6 401.9L740.2 391.2L742.5 380.6L744.5 369.9L746.2 359.2L747.6 348.5L748.6 337.7L749.4 327L749.8 316.3L750 305.5L749.8 294.8L749.4 284L748.6 273.3L747.6 262.5L746.2 251.8L744.5 241.1L742.5 230.4L740.2 219.8L737.6 209.1L734.6 198.5L731.3 187.9L727.7 177.4L723.8 166.9L719.5 156.4L714.8 146L709.8 135.6L704.5 125.3L698.8 115.1L692.6 104.9L686.2 94.8L679.3 84.8L672 74.8L664.2 65L656.1 55.3L647.5 45.7L638.4 36.3L628.8 26.9L618.8 17.8L608.3 8.8L597.2 0M629.7 611L643.3 603.2L656.4 595.1L669.1 586.8L681.3 578.2L693 569.3L704.2 560.2L715 550.9L725.2 541.5L735 531.8L744.3 522L753.1 512L761.5 501.9L769.3 491.6L776.7 481.3L783.7 470.8L790.1 460.2L796.1 449.5L801.7 438.8L806.8 427.9L811.4 417L815.6 406L819.3 395L822.6 383.9L825.5 372.8L827.9 361.6L829.8 350.4L831.4 339.2L832.5 328L833.1 316.8L833.3 305.5L833.1 294.3L832.5 283L831.4 271.8L829.8 260.6L827.9 249.4L825.5 238.2L822.6 227.1L819.3 216L815.6 205L811.4 194L806.8 183.1L801.7 172.3L796.1 161.5L790.1 150.8L783.7 140.2L776.7 129.7L769.3 119.4L761.5 109.1L753.1 99L744.3 89L735 79.2L725.2 69.5L715 60.1L704.2 50.8L693 41.7L681.3 32.9L669.1 24.2L656.4 15.9L643.3 7.8L629.7 0M662.1 611L677.4 604.4L692.4 597.4L707.1 590.1L721.4 582.4L735.4 574.4L748.9 566L762 557.4L774.7 548.4L786.9 539.2L798.6 529.7L809.8 520L820.5 510L830.7 499.9L840.3 489.5L849.5 478.9L858 468.1L866 457.2L873.4 446.1L880.3 434.9L886.6 423.5L892.3 412L897.4 400.5L901.9 388.8L905.8 377L909.1 365.2L911.8 353.4L913.9 341.4L915.5 329.5L916.4 317.5L916.7 305.5L916.4 293.5L915.5 281.5L913.9 269.6L911.8 257.7L909.1 245.8L905.8 234L901.9 222.2L897.4 210.5L892.3 199L886.6 187.5L880.3 176.1L873.4 164.9L866 153.8L858 142.9L849.5 132.1L840.3 121.6L830.7 111.2L820.5 101L809.8 91L798.6 81.3L786.9 71.8L774.7 62.6L762 53.6L748.9 45L735.4 36.6L721.4 28.6L707.1 20.9L692.4 13.6L677.4 6.6L662.1 0M152.8 539.6L158.8 538.2L165.1 536.8L171.4 535.4L177.9 534.1L184.5 532.8L191.2 531.5L198 530.3L204.9 529.2L211.9 528L219 526.9L226.2 525.9L233.4 524.8L240.8 523.9L248.2 522.9L255.7 522L263.3 521.1L270.9 520.3L278.6 519.5L286.3 518.7L294.1 517.9L302 517.2L309.9 516.6L317.8 515.9L325.8 515.3L333.9 514.7L341.9 514.2L350.1 513.6L358.2 513.2L366.4 512.7L374.6 512.3L382.8 511.9L391.1 511.5L399.4 511.1L407.7 510.8L416 510.5L424.4 510.3L432.7 510L441.1 509.8L449.5 509.7L457.9 509.5L466.3 509.4L474.7 509.3L483.1 509.2L491.6 509.2L500 509.2L508.4 509.2L516.9 509.2L525.3 509.3L533.7 509.4L542.1 509.5L550.5 509.7L558.9 509.8L567.3 510L575.6 510.3L584 510.5L592.3 510.8L600.6 511.1L608.9 511.5L617.2 511.9L625.4 512.3L633.6 512.7L641.8 513.2L649.9 513.6L658.1 514.2L666.1 514.7L674.2 515.3L682.2 515.9L690.1 516.6L698 517.2L705.9 517.9L713.7 518.7L721.4 519.5L729.1 520.3L736.7 521.1L744.3 522L751.8 522.9L759.2 523.9L766.6 524.8L773.8 525.9L781 526.9L788.1 528L795.1 529.2L802 530.3L808.8 531.5L815.5 532.8L822.1 534.1L828.6 535.4L834.9 536.8L841.2 538.2L847.2 539.6M40.9 432.8L50.4 431.4L59.9 430L69.5 428.7L79.2 427.4L88.9 426.3L98.7 425.1L108.5 424L118.4 423L128.3 422L138.3 421.1L148.3 420.2L158.3 419.3L168.4 418.5L178.5 417.7L188.6 417L198.8 416.3L209 415.6L219.2 415L229.4 414.4L239.7 413.8L249.9 413.3L260.2 412.7L270.6 412.3L280.9 411.8L291.2 411.4L301.6 411L312 410.6L322.3 410.2L332.7 409.9L343.1 409.6L353.6 409.3L364 409L374.4 408.7L384.9 408.5L395.3 408.3L405.8 408.1L416.2 408L426.7 407.8L437.1 407.7L447.6 407.6L458.1 407.5L468.6 407.4L479 407.4L489.5 407.4L500 407.3L510.5 407.4L521 407.4L531.4 407.4L541.9 407.5L552.4 407.6L562.9 407.7L573.3 407.8L583.8 408L594.2 408.1L604.7 408.3L615.1 408.5L625.6 408.7L636 409L646.4 409.3L656.9 409.6L667.3 409.9L677.7 410.2L688 410.6L698.4 411L708.8 411.4L719.1 411.8L729.4 412.3L739.8 412.7L750.1 413.3L760.3 413.8L770.6 414.4L780.8 415L791 415.6L801.2 416.3L811.4 417L821.5 417.7L831.6 418.5L841.7 419.3L851.7 420.2L861.7 421.1L871.7 422L881.6 423L891.5 424L901.3 425.1L911.1 426.3L920.8 427.4L930.5 428.7L940.1 430L949.6 431.4L959.1 432.8M0 305.5L11.1 305.5L22.2 305.5L33.3 305.5L44.4 305.5L55.6 305.5L66.7 305.5L77.8 305.5L88.9 305.5L100 305.5L111.1 305.5L122.2 305.5L133.3 305.5L144.4 305.5L155.6 305.5L166.7 305.5L177.8 305.5L188.9 305.5L200 305.5L211.1 305.5L222.2 305.5L233.3 305.5L244.4 305.5L255.6 305.5L266.7 305.5L277.8 305.5L288.9 305.5L300 305.5L311.1 305.5L322.2 305.5L333.3 305.5L344.4 305.5L355.6 305.5L366.7 305.5L377.8 305.5L388.9 305.5L400 305.5L411.1 305.5L422.2 305.5L433.3 305.5L444.4 305.5L455.6 305.5L466.7 305.5L477.8 305.5L488.9 305.5L500 305.5L511.1 305.5L522.2 305.5L533.3 305.5L544.4 305.5L555.6 305.5L566.7 305.5L577.8 305.5L588.9 305.5L600 305.5L611.1 305.5L622.2 305.5L633.3 305.5L644.4 305.5L655.6 305.5L666.7 305.5L677.8 305.5L688.9 305.5L700 305.5L711.1 305.5L722.2 305.5L733.3 305.5L744.4 305.5L755.6 305.5L766.7 305.5L777.8 305.5L788.9 305.5L800 305.5L811.1 305.5L822.2 305.5L833.3 305.5L844.4 305.5L855.6 305.5L866.7 305.5L877.8 305.5L888.9 305.5L900 305.5L911.1 305.5L922.2 305.5L933.3 305.5L944.4 305.5L955.6 305.5L966.7 305.5L977.8 305.5L988.9 305.5L1000 305.5M40.9 178.2L50.4 179.6L59.9 181L69.5 182.3L79.2 183.6L88.9 184.8L98.7 185.9L108.5 187L118.4 188L128.3 189L138.3 189.9L148.3 190.8L158.3 191.7L168.4 192.5L178.5 193.3L188.6 194L198.8 194.7L209 195.4L219.2 196L229.4 196.6L239.7 197.2L249.9 197.8L260.2 198.3L270.6 198.8L280.9 199.2L291.2 199.7L301.6 200.1L312 200.4L322.3 200.8L332.7 201.1L343.1 201.5L353.6 201.8L364 202L374.4 202.3L384.9 202.5L395.3 202.7L405.8 202.9L416.2 203.1L426.7 203.2L437.1 203.3L447.6 203.4L458.1 203.5L468.6 203.6L479 203.6L489.5 203.7L500 203.7L510.5 203.7L521 203.6L531.4 203.6L541.9 203.5L552.4 203.4L562.9 203.3L573.3 203.2L583.8 203.1L594.2 202.9L604.7 202.7L615.1 202.5L625.6 202.3L636 202L646.4 201.8L656.9 201.5L667.3 201.1L677.7 200.8L688 200.4L698.4 200.1L708.8 199.7L719.1 199.2L729.4 198.8L739.8 198.3L750.1 197.8L760.3 197.2L770.6 196.6L780.8 196L791 195.4L801.2 194.7L811.4 194L821.5 193.3L831.6 192.5L841.7 191.7L851.7 190.8L861.7 189.9L871.7 189L881.6 188L891.5 187L901.3 185.9L911.1 184.8L920.8 183.6L930.5 182.3L940.1 181L949.6 179.6L959.1 178.2M152.8 71.4L158.8 72.8L165.1 74.2L171.4 75.6L177.9 76.9L184.5 78.2L191.2 79.5L198 80.7L204.9 81.9L211.9 83L219 84.1L226.2 85.2L233.4 86.2L240.8 87.2L248.2 88.1L255.7 89L263.3 89.9L270.9 90.7L278.6 91.6L286.3 92.3L294.1 93.1L302 93.8L309.9 94.5L317.8 95.1L325.8 95.7L333.9 96.3L341.9 96.8L350.1 97.4L358.2 97.9L366.4 98.3L374.6 98.8L382.8 99.2L391.1 99.5L399.4 99.9L407.7 100.2L416 100.5L424.4 100.7L432.7 101L441.1 101.2L449.5 101.3L457.9 101.5L466.3 101.6L474.7 101.7L483.1 101.8L491.6 101.8L500 101.8L508.4 101.8L516.9 101.8L525.3 101.7L533.7 101.6L542.1 101.5L550.5 101.3L558.9 101.2L567.3 101L575.6 100.7L584 100.5L592.3 100.2L600.6 99.9L608.9 99.5L617.2 99.2L625.4 98.8L633.6 98.3L641.8 97.9L649.9 97.4L658.1 96.8L666.1 96.3L674.2 95.7L682.2 95.1L690.1 94.5L698 93.8L705.9 93.1L713.7 92.3L721.4 91.6L729.1 90.7L736.7 89.9L744.3 89L751.8 88.1L759.2 87.2L766.6 86.2L773.8 85.2L781 84.1L788.1 83L795.1 81.9L802 80.7L808.8 79.5L815.5 78.2L822.1 76.9L828.6 75.6L834.9 74.2L841.2 72.8L847.2 71.4" };

};
__m["fonts.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fontVariables = void 0;
exports.fontVariables = "fv";

};
__m["fs.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.statSync = exports.readdirSync = exports.existsSync = exports.readFileSync = void 0;
const F = { "/r/content/blog/_entwurf-vorlage.md": "---\ntitle: Vorlage für einen Artikel\nslug: vorlage\ndate: 2026-01-01\nsummary: Interne Vorlage. Wird nicht veröffentlicht.\ntags: []\ndraft: true\n---\n\nDiese Datei zeigt das erwartete Frontmatter. Sie ist als Entwurf markiert und erscheint weder in der Übersicht noch im Feed oder in der Sitemap.\n\n## Abschnitt\n\nText in Markdown. Rohes HTML wird nicht gerendert.\n", "/r/content/blog/just-paying-attention-how-to-understand-human-emotions.md": "---\ntitle: \"„Just paying attention“ – How to understand human emotions\"\nslug: just-paying-attention-how-to-understand-human-emotions\ndate: 2026-12-03\nsummary: \"„Just paying attention“ – How to understand human emotions\"\nkind: essay\ntopic: \"Potential vision for 2027\"\ntags: [\"Vision\"]\ndraft: false\n---\n## Just Paying Attention\n\n*Thoughts from a CS and business student on becoming an expert in Computer Vision*\n\n------------------------------------------------------------------------\n\n### Why Computer Vision\n\nI am currently interested in **Computer Vision**. One of the best ways to become an expert in any field is to invest a lot of time into that topic.\n\nFor me, a person with ADHD, investing a lot of time into one topic is really hard. But looking back, you are always grateful for what you have done.\n\nAfter the final CS188 lecture\n\n*After the final CS188 lecture.*\n\n### Rule No. 1\n\nI just heard the final CS188 lecture of Emma Pierson. The most important rule she gave was:\n\n> **Rule No. 1: Do a lot of it and excel at it.**\n\nBeing really good at something takes time, so invest time into it. Every day I see that there are a ton of things you can do in this world. Just stick with something. You need about 10,000 hours to become good at it.\n\nSlide: \\#1 rule, do a lot of whatever you decide to excel at\n\n*Her slide: “\\#1 rule: Do A LOT of whatever you decide to excel at”.*\n\n### What I will do\n\nNext year I want to fully invest into Computer Vision. This Saturday and Sunday I will take the first step in that direction: I want to progress with all my I2DL programming tasks that are on my bucket list.\n\n**My plan for the next year:**\n\n1.  Do only things that are Computer Vision related.\n2.  Learn how to train models in that field.\n3.  Talk to customers about the field and about current pains.\n4.  Just do a lot of projects in that field.\n", "/r/content/blog/what-it-means-to-be-an-entrepreneur.md": "---\ntitle: \"What it means to be an entrepreneur\"\nslug: what-it-means-to-be-an-entrepreneur\ndate: 2026-11-16\nsummary: \"What it means to be an entrepreneur\"\nkind: essay\ntags: [\"Just do\"]\ndraft: false\n---\nLast week I had a call with a friend who works in Silicon Valley. He studied in Germany and later moved to the US. I took away a few lessons from that conversation that I want to write down here.\n\n## 1. Distribution is the bottleneck\n\nToday, building a product is easy. **Distribution is the hard part.** If you have a product, bring it out on a larger scale: work with influencers and run ads. Looking back, I didn’t do this enough, and it cost me the chance to scale.\n\n## 2. Mindset beats credentials\n\nThe people who succeed in Silicon Valley do so because of how they approach the world. My friend told me he learned nothing important at university and taught himself everything that mattered. To win, you need the mindset that you can **understand things by yourself**, and you shouldn’t outsource everything to AI tools.\n\n## 3. Think until it hurts\n\nThink deeply about things and understand them fully. What does it actually mean? **Think until your brain hurts.** Question your surroundings, and question them hard.\n\n## Know your numbers\n\nOne more lesson comes from my Technology Entrepreneurship class at Berkeley. It taught me that you should always know your numbers: if you take action X, what does it cost, and what does it bring in? Not everything has to be profitable at the beginning, but you should know where you stand.\n\nMy intuition for growth is decent, but numbers (that means spreadsheets) tell you far more precisely what works and what doesn’t.\n\n## Next steps for my last month here\n\nI believe it’s still possible to find an internship starting in March, but I need to hurry. This is what I’m looking for:\n\n- **Duration:** March to May 2027\n- **Industry:** AI company\n- **Location:** San Francisco\n- **Field:** Human resources\n\nTwo companies I find interesting are [Outship](https://www.linkedin.com/company/outship-ai/home/) and Clear.\n\nLet’s keep moving.\n", "/r/content/cv-extra.json": "{\n  \"de\": {\n    \"headline\": \"Curious how the world works. Driven to make it better.\",\n    \"place\": \"München · Berkeley\",\n    \"updated\": \"Stand\",\n    \"fileTitle\": \"Jonas Juchelka – Lebenslauf\",\n    \"sections\": {\n      \"education\": \"Ausbildung\",\n      \"experience\": \"Berufserfahrung\",\n      \"founding\": \"Gründungen und Engagement\",\n      \"awards\": \"Stipendien und Auszeichnungen\",\n      \"skills\": \"Kenntnisse und Interessen\"\n    },\n    \"skills\": [\n      [\n        \"Sprachen\",\n        \"Deutsch (Muttersprache), Englisch (fließend), Spanisch (verhandlungssicher), Französisch (Grundkenntnisse)\"\n      ],\n      [\n        \"IT\",\n        \"Python, R, Java, Swift, Gurobi, LaTeX, Supabase\"\n      ],\n      [\n        \"Interessen\",\n        \"Netzwerkstrategie von Airlines, Bahn- und Nahverkehrsplanung, Start-up-Ökosysteme, Posaune\"\n      ]\n    ]\n  },\n  \"en\": {\n    \"headline\": \"Curious how the world works. Driven to make it better.\",\n    \"place\": \"Munich · Berkeley\",\n    \"updated\": \"As of\",\n    \"fileTitle\": \"Jonas Juchelka – CV\",\n    \"sections\": {\n      \"education\": \"Education\",\n      \"experience\": \"Professional Experience\",\n      \"founding\": \"Entrepreneurship and Leadership\",\n      \"awards\": \"Scholarships and Awards\",\n      \"skills\": \"Skills and Interests\"\n    },\n    \"skills\": [\n      [\n        \"Languages\",\n        \"German (native), English (fluent), Spanish (professional), French (basic)\"\n      ],\n      [\n        \"IT\",\n        \"Python, R, Java, Swift, Gurobi, LaTeX, Supabase\"\n      ],\n      [\n        \"Interests\",\n        \"Airline network strategy, rail and public transport planning, startup ecosystems, trombone\"\n      ]\n    ]\n  }\n}\n", "/r/content/cv.json": "{\n  \"places\": {\n    \"muenchen\": {\n      \"name\": \"München\",\n      \"lat\": 48.14,\n      \"lon\": 11.58,\n      \"when\": \"seit 2024\",\n      \"what\": \"Studium an der TU München\",\n      \"badge\": \"home\"\n    },\n    \"berkeley\": {\n      \"name\": \"Berkeley\",\n      \"lat\": 37.87,\n      \"lon\": -122.27,\n      \"when\": \"Herbst 2026\",\n      \"what\": \"Auslandssemester an der UC Berkeley\",\n      \"badge\": \"now\"\n    },\n    \"aachen\": {\n      \"name\": \"Aachen\",\n      \"lat\": 50.78,\n      \"lon\": 6.08,\n      \"when\": \"bis 2024\",\n      \"what\": \"Schulzeit und Abitur\",\n      \"label\": \"none\"\n    },\n    \"madrid\": {\n      \"name\": \"Madrid\",\n      \"lat\": 40.42,\n      \"lon\": -3.7,\n      \"when\": \"Herbst 2021\",\n      \"what\": \"Auslandsaufenthalt am Colegio Tajamar\",\n      \"label\": \"left\"\n    },\n    \"juja\": {\n      \"name\": \"Juja\",\n      \"lat\": -1.1,\n      \"lon\": 37.01,\n      \"when\": \"2016 und 2018\",\n      \"what\": \"Schultrimester und Freiwilligenarbeit in Kenia\"\n    }\n  },\n  \"entries\": [\n    {\n      \"id\": \"audition\",\n      \"kind\": \"station\",\n      \"pinned\": true,\n      \"now\": true,\n      \"year\": 2026,\n      \"date\": \"seit 10.2026\",\n      \"place\": \"San Francisco\",\n      \"loc\": \"berkeley\",\n      \"tags\": [\n        \"Gründen\",\n        \"Projekt\"\n      ],\n      \"title\": \"Audition\",\n      \"org\": \"Mitgründer · KI-gestütztes Vorinterview für Bewerbungsprozesse\",\n      \"icon\": \"mic\",\n      \"why\": \"Ein KI-Vorinterview vor dem ersten Gespräch, damit Unternehmen früh sehen, wer die Anforderungen wirklich erfüllt.\",\n      \"text\": [\n        \"Audition ist beim SF Tech Week Hackathon entstanden. Seitdem entwickeln wir es als Startup weiter.\",\n        \"Unternehmen geben Rolle und Anforderungen ein, die KI schlägt passende Fragen vor und das Unternehmen gibt sie frei. Bewerberinnen und Bewerber antworten über einen Link in einer durchgehenden Videoaufnahme; anschließend erhält das Unternehmen eine strukturierte Auswertung.\"\n      ],\n      \"points\": [\n        \"Vorinterview, das Unternehmen vor dem ersten persönlichen Gespräch an viele Bewerber versenden\",\n        \"Aufzeichnung von Bildschirm, Stimme und Antwortverhalten\",\n        \"Bewerbung beim Accelerator a16z speedrun\"\n      ],\n      \"links\": [],\n      \"cv\": {\n        \"org\": \"Audition\",\n        \"title\": \"Mitgründer · KI-Vorinterview für Recruiting\",\n        \"points\": [\n          \"Beim SF Tech Week Hackathon gestartet und als Startup weiterentwickelt; Bewerbung bei a16z speedrun\"\n        ]\n      }\n    },\n    {\n      \"id\": \"concentr8\",\n      \"kind\": \"station\",\n      \"pinned\": true,\n      \"now\": true,\n      \"year\": 2026,\n      \"date\": \"seit 10.2026\",\n      \"place\": \"Berkeley\",\n      \"loc\": \"berkeley\",\n      \"tags\": [\n        \"Gründen\",\n        \"Projekt\"\n      ],\n      \"title\": \"Concentr8\",\n      \"org\": \"Mitgründer · Fokus-App für neurodivergente Studierende · Backend\",\n      \"icon\": \"target\",\n      \"photo\": {\n        \"file\": \"concentr8.jpg\",\n        \"alt\": \"Ich mit dem Team von Concentr8\",\n        \"focus\": \"50% 40%\"\n      },\n      \"why\": \"Eine App, die Studierende beim Lernen zur Aufgabe zurückführt, bevor die Ablenkung gewinnt.\",\n      \"text\": [\n        \"Concentr8 ist bei Cal Hacks 13.0 in San Francisco entstanden. Anschließend haben wir es mit unserem Projekt aus dem Berkeley-Kurs Technology Entrepreneurship (ENGIN 183E) zusammengeführt.\",\n        \"Ich verantworte das Backend, im Team mit Jinyuan Xu und Camila Scotti Pinto.\"\n      ],\n      \"points\": [\n        \"Mac-App, die ablenkende Apps und Websites während einer Lerneinheit sperrt\",\n        \"Automatische Anrufe zu festen Lernzeiten: morgens, mittags, abends\",\n        \"KI-Assistent, der zuerst Rückfragen stellt und dann einen Plan mit Lerneinheiten vorschlägt\",\n        \"Anmeldung mit Google und Anbindung an den Google Kalender\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"Download-Seite\",\n          \"url\": \"https://concentr8.github.io/\"\n        },\n        {\n          \"label\": \"Cal Hacks\",\n          \"url\": \"https://calhacks.io/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Concentr8\",\n        \"title\": \"Mitgründer, Backend · Fokus-App für neurodivergente Studierende\",\n        \"points\": [\n          \"Backend gebaut: Mac-App gegen Ablenkung, Anrufe zu festen Lernzeiten, KI-Planung mit Google Kalender\",\n          \"Bei Cal Hacks 13.0 gestartet, im Berkeley-Kurs Technology Entrepreneurship (ENGIN 183E) weiterentwickelt\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"berkeley\",\n      \"kind\": \"station\",\n      \"now\": true,\n      \"year\": 2026,\n      \"date\": \"08.2026 – 12.2026\",\n      \"place\": \"Berkeley, USA\",\n      \"loc\": \"berkeley\",\n      \"tags\": [\n        \"Studium\",\n        \"Ausland\"\n      ],\n      \"title\": \"Auslandssemester\",\n      \"org\": \"University of California, Berkeley · Berkeley International Study Program\",\n      \"logo\": \"ucberkeley.svg\",\n      \"photo\": {\n        \"file\": \"berkeley.jpg\",\n        \"alt\": \"Ich an der Bucht von San Francisco\",\n        \"focus\": \"60% 40%\"\n      },\n      \"why\": \"Ein Semester an einer der führenden Universitäten für Informatik, mitten im Ökosystem der KI-Startups.\",\n      \"text\": [\n        \"Über das Berkeley International Study Program studiere ich im Herbst 2026 an der UC Berkeley. Neben den Kursen nehme ich an Hackathons teil und arbeite an eigenen Gründungsprojekten.\"\n      ],\n      \"points\": [\n        \"Introduction to Artificial Intelligence (CS 188)\",\n        \"Sex, Health and Data (Sociology 126)\",\n        \"Technology Entrepreneurship (ENGIN 183E) bei Naeem Zafar\",\n        \"Gefördert durch die Stiftung der Deutschen Wirtschaft\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"UC Berkeley\",\n          \"url\": \"https://www.berkeley.edu/\"\n        },\n        {\n          \"label\": \"Berkeley International Study Program\",\n          \"url\": \"https://bisp.berkeley.edu/\"\n        },\n        {\n          \"label\": \"CS 188\",\n          \"url\": \"https://inst.eecs.berkeley.edu/~cs188/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"University of California, Berkeley\",\n        \"title\": \"Austauschsemester · Berkeley International Study Program\",\n        \"points\": [\n          \"Introduction to Artificial Intelligence (CS 188); Sex, Health and Data (Sociology 126)\",\n          \"Technology Entrepreneurship (ENGIN 183E) bei Naeem Zafar; gefördert durch die sdw\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"tutor\",\n      \"kind\": \"station\",\n      \"year\": 2025,\n      \"date\": \"08.2025 – 04.2026\",\n      \"place\": \"München\",\n      \"loc\": \"muenchen\",\n      \"tags\": [\n        \"Arbeit\"\n      ],\n      \"title\": \"Tutor für Operations Research\",\n      \"org\": \"TU München · Lehrstuhl Prof. Kolisch\",\n      \"logo\": \"tum.svg\",\n      \"why\": \"Ausgewählt aufgrund einer Kursleistung unter den besten 5 %; anschließend habe ich den Kurs selbst als Tutor unterrichtet.\",\n      \"text\": [\n        \"Im Wintersemester 2025/26 und im Sommersemester 2026 habe ich das Tutorium zu „Operations Research and Decision Analysis“ gehalten und Studierende zusätzlich einzeln betreut. Den Kurs selbst habe ich mit 1,3 abgeschlossen.\"\n      ],\n      \"points\": [\n        \"4 Stunden Tutorium pro Woche für rund 25 Studierende\",\n        \"Übungsaufgaben selbst konzipiert\",\n        \"Simplex, Netzwerkflüsse, ganzzahlige Optimierung\",\n        \"Modellierung mit Gurobi\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"TU München\",\n          \"url\": \"https://www.tum.de/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Technische Universität München\",\n        \"title\": \"Tutor, Operations Research and Decision Analysis\",\n        \"points\": [\n          \"Nach Kursleistung (Top 5 %, Note 1,3) ausgewählt; 4 Std. Tutorium pro Woche für rund 25 Studierende\",\n          \"Übungen zu Simplex, Netzwerkflüssen und ganzzahliger Optimierung (Gurobi) erstellt; Einzelbetreuung\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"ritzenhoefer\",\n      \"kind\": \"station\",\n      \"year\": 2025,\n      \"date\": \"08.2025 – 10.2025\",\n      \"place\": \"Düsseldorf\",\n      \"tags\": [\n        \"Arbeit\"\n      ],\n      \"title\": \"Fellow, Strategie- und Transformationsberatung\",\n      \"org\": \"ritzenhoefer & company\",\n      \"logo\": \"ritzenhoefer.png\",\n      \"photo\": {\n        \"file\": \"ritzenhoefer.jpg\",\n        \"alt\": \"Ich mit Laptop am Bahnhof auf dem Weg zum Kunden\",\n        \"focus\": \"60% 35%\"\n      },\n      \"why\": \"Mitarbeit an einem großen Transformationsprojekt einer deutschen Großbank, direkt beim Kunden.\",\n      \"text\": [\n        \"ritzenhoefer & company berät Großbanken, Versicherungen und Industrieunternehmen bei umfassenden Transformationen. Ich war überwiegend beim Kunden vor Ort und habe das Projektmanagement-Office (PMO) unterstützt.\"\n      ],\n      \"points\": [\n        \"Runbook-Berichtswesen technisch und organisatorisch verantwortet, Teile davon mit Excel-Makros automatisiert\",\n        \"Change-Request-Prozess verbessert und über 70 Change Requests gesteuert\",\n        \"Entscheidungsvorlagen bis zum Lenkungsausschuss erstellt\",\n        \"Job-Sharing-Modell für Senior Consultants entwickelt\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"ritzenhoefer & company\",\n          \"url\": \"https://www.ritzenhoefer.com/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"ritzenhoefer & company\",\n        \"title\": \"Fellow, Strategie- und Transformationsberatung\",\n        \"points\": [\n          \"Runbook-Reporting im PMO der Transformation einer Großbank verantwortet und teilautomatisiert\",\n          \"Change-Request-Prozess verbessert, 70+ Change Requests gesteuert; Vorlagen für Lenkungsausschuss\"\n        ],\n        \"extra\": [\n          \"60/60-Jobsharing-Modell für Senior Consultants entwickelt\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"comstruct\",\n      \"kind\": \"station\",\n      \"year\": 2025,\n      \"date\": \"03.2025 – 05.2025\",\n      \"place\": \"München\",\n      \"loc\": \"muenchen\",\n      \"tags\": [\n        \"Arbeit\"\n      ],\n      \"title\": \"Praktikum Business Development\",\n      \"org\": \"comstruct · Software für den Materialeinkauf am Bau, Series A\",\n      \"logo\": \"comstruct.svg\",\n      \"photo\": {\n        \"file\": \"comstruct.jpg\",\n        \"alt\": \"Ich mit einem Kollegen im Büro von comstruct\",\n        \"focus\": \"50% 30%\"\n      },\n      \"why\": \"74 Lieferanten in neun Wochen angebunden, im Go-to-Market-Team eines Series-A-Startups.\",\n      \"text\": [\n        \"comstruct digitalisiert den Materialeinkauf von Bauunternehmen: Bestellungen, Lieferscheine und Rechnungen laufen digital zwischen Bauunternehmen und Lieferanten. Ich war Teil des Go-to-Market-Teams.\"\n      ],\n      \"points\": [\n        \"74 Lieferanten in 9 Wochen angebunden, einschließlich technischer Integration\",\n        \"Prozess der Lieferantenanbindung analysiert und verbessert\",\n        \"comstruct auf der Fachmesse BAUMA vertreten\",\n        \"Team-Events für das gesamte Unternehmen organisiert\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"comstruct.com\",\n          \"url\": \"https://www.comstruct.com/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"comstruct\",\n        \"title\": \"Business Development, Supply Chain Integration (Praktikum)\",\n        \"points\": [\n          \"74 Lieferanten in 9 Wochen an die Plattform eines Series-A-Startups angebunden, inkl. Integration\",\n          \"Lieferantenanbindung analysiert und verbessert; comstruct auf der Fachmesse BAUMA vertreten\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"shapely\",\n      \"kind\": \"station\",\n      \"year\": 2026,\n      \"date\": \"03.2026 – 05.2026\",\n      \"place\": \"München\",\n      \"loc\": \"muenchen\",\n      \"tags\": [\n        \"Gründen\",\n        \"Projekt\"\n      ],\n      \"title\": \"Shapely\",\n      \"org\": \"Mitgründer · Ersatzteile aus dem 3D-Drucker\",\n      \"logo\": \"shapely.png\",\n      \"why\": \"Ersatzteile drucken, für die es keine CAD-Datei gibt. Und lernen, wann man ein Geschäftsmodell aufgibt.\",\n      \"text\": [\n        \"Bricht ein Kunststoffteil, gibt es oft weder Ersatz noch eine Konstruktionsdatei. Shapely sollte genau diese Lücke schließen: Teil fotografieren oder scannen, daraus ein druckfertiges Modell erstellen, drucken und liefern.\",\n        \"Wir waren zu dritt, alle von der TU München, und Teil des TUM Startup Launchpad. Ich habe Strategie, Finanzen und Go-to-Market verantwortet.\"\n      ],\n      \"points\": [\n        \"Erste Aufträge bewusst von Hand umgesetzt: in Fusion 360 modelliert, auf einem Bambu Lab X1 Carbon gedruckt und selbst ausgeliefert\",\n        \"Web-Plattform, die passende Teile auf Thingiverse und Printables findet\",\n        \"iPhone-Prototyp, der Teile mit dem LiDAR-Scanner erfasst (Swift, ARKit, Supabase)\",\n        \"Interviews mit Instandhaltern und Konstrukteuren geführt, Wettbewerber wie Replique und 3YOURMIND analysiert\",\n        \"Ergebnis der Tests: Das Modell trägt nicht, wir haben es eingestellt\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"shapely.live\",\n          \"url\": \"https://shapely.live/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Shapely\",\n        \"title\": \"Mitgründer, Strategie und Finanzen · 3D-gedruckte Ersatzteile ohne CAD-Datei\",\n        \"points\": [\n          \"Geschäftsmodell im Dreierteam im TUM Startup Launchpad aufgebaut; erste Aufträge selbst geliefert\",\n          \"Zahlungsbereitschaft in Interviews mit Instandhaltern geprüft, Modell auf Basis der Ergebnisse eingestellt\"\n        ],\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"tum\",\n      \"kind\": \"station\",\n      \"now\": true,\n      \"year\": 2024,\n      \"date\": \"seit 10.2024\",\n      \"place\": \"München\",\n      \"loc\": \"muenchen\",\n      \"tags\": [\n        \"Studium\"\n      ],\n      \"title\": \"Bachelorstudium an der TU München\",\n      \"org\": \"B.Sc. Management and Technology · Vertiefung Computer Engineering\",\n      \"logo\": \"tum.svg\",\n      \"why\": \"Ein Studium an der Schnittstelle von Wirtschaft und Informatik, mit einer Aufnahmequote von 9 %.\",\n      \"text\": [\n        \"Ich studiere seit dem Wintersemester 2024/25 an der Technischen Universität München, mit Vertiefung in Computer Engineering. Der Abschluss ist für 2027 geplant.\"\n      ],\n      \"points\": [\n        \"Notenschnitt 1,6 (Top 10 %)\",\n        \"Vertiefung Computer Engineering\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"TU München\",\n          \"url\": \"https://www.tum.de/\"\n        },\n        {\n          \"label\": \"Studiengang\",\n          \"url\": \"https://www.mgt.tum.de/de/programs/bachelor-in-management-technology/muenchen\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Technische Universität München\",\n        \"title\": \"B.Sc. Management and Technology, Vertiefung Computer Engineering\",\n        \"points\": [\n          \"Notenschnitt 1,6 (Top 10 %) in einem Studiengang mit 9 % Aufnahmequote\"\n        ],\n        \"link\": 0\n      },\n      \"photo\": {\n        \"file\": \"tum.jpg\",\n        \"alt\": \"Ich bei der Begrüßungsveranstaltung an der TU München\",\n        \"focus\": \"50% 28%\"\n      }\n    },\n    {\n      \"id\": \"cycos\",\n      \"kind\": \"station\",\n      \"year\": 2024,\n      \"date\": \"06.2024\",\n      \"place\": \"Aachen\",\n      \"loc\": \"aachen\",\n      \"tags\": [\n        \"Arbeit\"\n      ],\n      \"title\": \"Praktikum Netzwerktechnik und Programmierung\",\n      \"org\": \"cycos AG · ein Unternehmen von Eviden (Atos)\",\n      \"logo\": \"cy.svg\",\n      \"photo\": {\n        \"file\": \"cycos.jpg\",\n        \"alt\": \"Ich vor dem Logo von cycos\",\n        \"focus\": \"70% 40%\"\n      },\n      \"why\": \"Erste praktische Erfahrung in Softwareentwicklung und Netzwerktechnik: Server, virtuelle Maschinen und Java.\",\n      \"text\": [\n        \"cycos entwickelt seit über 30 Jahren Software für Telekommunikation, von analogen Systemen bis zu cloudbasierten Kollaborationslösungen. Ich war vier Wochen im Entwicklungsteam.\"\n      ],\n      \"points\": [\n        \"Netzwerkgrundlagen: IP-Adressierung, Routing, Protokolle\",\n        \"Linux-Server und virtuelle Maschinen mit Proxmox aufgesetzt\",\n        \"Objektorientierte Programmierung in Java\",\n        \"Einblick in Telefonie und VoIP\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"cycos.com\",\n          \"url\": \"https://www.cycos.com/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"cycos AG (Eviden, Atos)\",\n        \"title\": \"Praktikum Netzwerktechnik und Programmierung\",\n        \"points\": [\n          \"Linux-Server und VMs mit Proxmox aufgesetzt; objektorientiert in Java im Entwicklerteam programmiert\"\n        ],\n        \"link\": 0,\n        \"optional\": false\n      }\n    },\n    {\n      \"id\": \"ffi\",\n      \"kind\": \"station\",\n      \"year\": 2024,\n      \"date\": \"04.2024 – 08.2026\",\n      \"place\": \"München\",\n      \"loc\": \"muenchen\",\n      \"tags\": [\n        \"Gründen\",\n        \"Engagement\"\n      ],\n      \"title\": \"Mitgründer und Vorstand\",\n      \"org\": \"Future Founders Initiative e.V. · seit 08.2026 im Beirat\",\n      \"logo\": \"ffi.png\",\n      \"photo\": {\n        \"file\": \"ffi.jpg\",\n        \"alt\": \"Gruppenbild der Future Founders Initiative vor den Bergen\",\n        \"focus\": \"50% 40%\"\n      },\n      \"why\": \"Mit fünf Gründungsmitgliedern gestartet, zu einer Initiative in drei Städten aufgebaut und anschließend bewusst übergeben.\",\n      \"text\": [\n        \"Die Future Founders Initiative bringt Studierende zusammen, die gründen wollen, und bietet kostenlose Workshops von der ersten Idee bis zum Pitch. Ich habe den Verein mitgegründet, im Vorstand aufgebaut und bin 2026 in den Beirat gewechselt.\"\n      ],\n      \"points\": [\n        \"Dreitägige Gründungsveranstaltungen für über 110 Studierende organisiert\",\n        \"Standorte in München, Frankfurt und Stuttgart\",\n        \"Vorstandsstruktur neu aufgesetzt\",\n        \"Leitwerte gemeinsam erarbeitet: Macher statt Zuschauer, füreinander einstehen, etwas hinterlassen, kein Ego\"\n      ],\n      \"links\": [],\n      \"cv\": {\n        \"org\": \"Future Founders Initiative e.V.\",\n        \"title\": \"Mitgründer und Vorstand · seit 08.2026 im Beirat\",\n        \"points\": [\n          \"Initiative von fünf Gründungsmitgliedern auf drei Standorte ausgebaut; Vorstandsstruktur neu aufgesetzt\",\n          \"Dreitägige Gründungsveranstaltungen für jeweils über 110 Studierende organisiert\"\n        ]\n      }\n    },\n    {\n      \"id\": \"abitur\",\n      \"kind\": \"station\",\n      \"year\": 2024,\n      \"date\": \"08.2016 – 06.2024\",\n      \"place\": \"Aachen\",\n      \"loc\": \"aachen\",\n      \"tags\": [\n        \"Schule\"\n      ],\n      \"title\": \"Abitur\",\n      \"org\": \"Bischöfliches Pius-Gymnasium Aachen · Leistungskurse Mathematik, Erdkunde, Deutsch\",\n      \"logo\": \"pius.png\",\n      \"why\": \"Abitur mit 1,2, MINT-EC-Zertifikat mit Auszeichnung und schon während der Schulzeit Mathematikvorlesungen an der RWTH Aachen.\",\n      \"text\": [\n        \"Am Pius-Gymnasium habe ich mich weit über den Unterricht hinaus engagiert: mit einem eigenen Förderkurs, in Nachhilfe und Hausaufgabenbetreuung und acht Jahre lang in der Big Band.\",\n        \"Parallel zur Oberstufe habe ich im Frühstudium die Vorlesung Höhere Mathematik an der RWTH Aachen besucht.\"\n      ],\n      \"points\": [\n        \"Abiturnote 1,2 (Top 10 %)\",\n        \"MINT-EC-Zertifikat mit Auszeichnung, die höchste von drei Stufen (Top 5 % des Jahrgangs)\",\n        \"Förderkurs „Economy & Innovation“ für die Klassen 8 bis 10 aufgebaut und ab Oktober 2022 wöchentlich zwei Stunden geleitet: Volkswirtschaft, persönliche Finanzen, Steuern, internationale Politik, künstliche Intelligenz, Präsentieren und Websites\",\n        \"Ein Schuljahr lang wöchentliche Mathematik-Einzelförderung für einen Fünftklässler mit besonderem Förderbedarf\",\n        \"Hausaufgabenbetreuung für die Unter- und Mittelstufe\",\n        \"Posaune in der Big Band seit 2016 und im Schulorchester: Konzerte, Schulfeste, Gedenkveranstaltungen\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"Pius-Gymnasium\",\n          \"url\": \"https://www.pius-gymnasium.de/\"\n        },\n        {\n          \"label\": \"MINT-EC\",\n          \"url\": \"https://www.mint-ec.de/\"\n        },\n        {\n          \"label\": \"RWTH Aachen\",\n          \"url\": \"https://www.rwth-aachen.de/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Bischöfliches Pius-Gymnasium Aachen\",\n        \"title\": \"Abitur 1,2 (Top 10 %) · Leistungskurse Mathematik, Erdkunde, Deutsch\",\n        \"points\": [\n          \"Frühstudium Höhere Mathematik an der RWTH Aachen parallel zur Oberstufe\",\n          \"Förderkurs „Economy & Innovation“ für Kl. 8–10 aufgebaut, ab 10.2022 wöchentlich geleitet: Wirtschaft, KI\",\n          \"Ein Schuljahr Mathe-Einzelförderung für einen jüngeren Schüler, „mit besonderem Erfolg“ bescheinigt\"\n        ],\n        \"extra\": [\n          \"Posaune in Big Band und Schulorchester seit 2016; Hausaufgabenbetreuung für die Unter- und Mittelstufe\"\n        ],\n        \"link\": 0\n      },\n      \"photo\": {\n        \"file\": \"pius.jpg\",\n        \"alt\": \"Ich bei der Abiturfeier mit meinem Zeugnis\",\n        \"focus\": \"40% 40%\"\n      }\n    },\n    {\n      \"id\": \"aixtron\",\n      \"kind\": \"station\",\n      \"year\": 2023,\n      \"date\": \"06.2023 – 07.2023\",\n      \"place\": \"Herzogenrath\",\n      \"loc\": \"aachen\",\n      \"tags\": [\n        \"Arbeit\"\n      ],\n      \"title\": \"Praktikum Personal und Kommunikation\",\n      \"org\": \"AIXTRON SE\",\n      \"logo\": \"aixtron.svg\",\n      \"why\": \"Zwei Wochen bei einem Anlagenbauer für die Halbleiterindustrie, in Personalabteilung und Unternehmenskommunikation.\",\n      \"text\": [\n        \"AIXTRON stellt Anlagen her, mit denen Verbindungshalbleiter für Displays, Laser und Solarzellen gefertigt werden. Ich habe in der Personalabteilung und in der Pressearbeit mitgearbeitet.\"\n      ],\n      \"points\": [\n        \"Azubi-Tag mitgeplant\",\n        \"Schülerseite der Karriere-Website überarbeitet\",\n        \"Pressemitteilungen mitbetreut\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"AIXTRON\",\n          \"url\": \"https://www.aixtron.com/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"AIXTRON SE\",\n        \"title\": \"Praktikum Personal und Kommunikation\",\n        \"points\": [\n          \"Azubi-Tag mitgeplant, Schülerseite der Karriere-Website überarbeitet und Pressemitteilungen mitbetreut\"\n        ],\n        \"link\": 0,\n        \"optional\": true\n      }\n    },\n    {\n      \"id\": \"madrid\",\n      \"kind\": \"station\",\n      \"year\": 2021,\n      \"date\": \"09.2021 – 12.2021\",\n      \"place\": \"Madrid, Spanien\",\n      \"loc\": \"madrid\",\n      \"tags\": [\n        \"Schule\",\n        \"Ausland\"\n      ],\n      \"title\": \"Auslandsaufenthalt in Madrid\",\n      \"org\": \"Colegio Tajamar · Bachillerato, naturwissenschaftlicher Zweig\",\n      \"logo\": \"tajamar.png\",\n      \"why\": \"Vier Monate im spanischen Schulsystem: mit Grundkenntnissen angekommen, am Ende regulär am Unterricht und an den Prüfungen teilgenommen.\",\n      \"text\": [\n        \"Im Herbst 2021 habe ich das erste Jahr des Bachillerato im naturwissenschaftlichen Zweig besucht, mit 37 Wochenstunden und denselben Prüfungen wie meine Klasse.\"\n      ],\n      \"points\": [\n        \"Schwerpunkt Biowissenschaften\",\n        \"Spanischkenntnisse im Schulalltag ausgebaut\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"Colegio Tajamar\",\n          \"url\": \"https://www.tajamar.es/\"\n        }\n      ],\n      \"cv\": {\n        \"hide\": true\n      }\n    },\n    {\n      \"id\": \"kenia2018\",\n      \"kind\": \"station\",\n      \"year\": 2018,\n      \"date\": \"03.2018 – 04.2018\",\n      \"place\": \"Juja, Kenia\",\n      \"loc\": \"juja\",\n      \"tags\": [\n        \"Engagement\",\n        \"Ausland\"\n      ],\n      \"title\": \"Freiwilligenarbeit in einem Kinderheim\",\n      \"org\": \"Star of Hope Children’s Home\",\n      \"icon\": \"heart\",\n      \"why\": \"Drei Wochen Mitarbeit in einem Kinderheim für Waisen und Kinder ohne familiären Rückhalt.\",\n      \"text\": [\n        \"Ich habe die Einrichtung im Alltag dort unterstützt, wo Hilfe gebraucht wurde, und abends Englischunterricht erhalten.\"\n      ],\n      \"points\": [\n        \"Mitarbeit an Bau- und Instandhaltungsarbeiten auf dem Gelände\",\n        \"Betreuung und Freizeitgestaltung mit den Kindern\"\n      ],\n      \"links\": [],\n      \"cv\": {\n        \"hide\": true\n      }\n    },\n    {\n      \"id\": \"kenia2016\",\n      \"kind\": \"station\",\n      \"year\": 2016,\n      \"date\": \"03.2016 – 05.2016\",\n      \"place\": \"Juja, Kenia\",\n      \"loc\": \"juja\",\n      \"tags\": [\n        \"Schule\",\n        \"Ausland\"\n      ],\n      \"title\": \"Schultrimester in Kenia\",\n      \"org\": \"Precious Blood Primary School · Juja bei Nairobi\",\n      \"icon\": \"school\",\n      \"why\": \"Drei Monate Unterricht in einem anderen Schulsystem. Hier begann mein Interesse an internationalen Perspektiven.\",\n      \"text\": [\n        \"Im Frühjahr 2016 habe ich ein Trimester an der Precious Blood Primary School verbracht und regulär am Unterricht der vierten Klasse teilgenommen.\"\n      ],\n      \"points\": [\n        \"Vollständiger Schulalltag in allen Fächern\",\n        \"Schwerpunkte: Mathematik und Musik\"\n      ],\n      \"links\": [],\n      \"cv\": {\n        \"hide\": true\n      }\n    },\n    {\n      \"id\": \"sdw\",\n      \"kind\": \"award\",\n      \"year\": 2024,\n      \"date\": \"seit 10.2024\",\n      \"tags\": [\n        \"Stipendium\"\n      ],\n      \"title\": \"Stipendium der Stiftung der Deutschen Wirtschaft\",\n      \"org\": \"Studienförderwerk Klaus Murmann\",\n      \"logo\": \"sdw.svg\",\n      \"why\": \"Förderung für Studierende mit Gemeinsinn und Unternehmergeist.\",\n      \"text\": [\n        \"Das Studienförderwerk Klaus Murmann ist eines der 13 Begabtenförderungswerke in Deutschland und fördert jedes Jahr rund 2.000 Studierende und Promovierende.\"\n      ],\n      \"points\": [],\n      \"links\": [\n        {\n          \"label\": \"sdw.org\",\n          \"url\": \"https://www.sdw.org/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Stiftung der Deutschen Wirtschaft (sdw)\",\n        \"title\": \"Stipendium; eines von 13 Begabtenförderungswerken\",\n        \"link\": 0\n      }\n    },\n    {\n      \"id\": \"hrs\",\n      \"kind\": \"award\",\n      \"year\": 2026,\n      \"date\": \"seit 10.2026\",\n      \"tags\": [\n        \"Stipendium\"\n      ],\n      \"title\": \"Stipendium der Hans Rudolf Stiftung\",\n      \"org\": \"Hans Rudolf Stiftung, München\",\n      \"logo\": \"hr-stiftung.png\",\n      \"why\": \"Stipendium für Studierende an Münchner Hochschulen.\",\n      \"text\": [],\n      \"points\": [],\n      \"links\": [],\n      \"cv\": {\n        \"org\": \"Hans Rudolf Stiftung\",\n        \"title\": \"Stipendium\"\n      }\n    },\n    {\n      \"id\": \"mintec\",\n      \"kind\": \"award\",\n      \"year\": 2024,\n      \"date\": \"06.2024\",\n      \"tags\": [\n        \"Auszeichnung\"\n      ],\n      \"title\": \"MINT-EC-Zertifikat mit Auszeichnung\",\n      \"org\": \"MINT-EC, das nationale Excellence-Schulnetzwerk\",\n      \"why\": \"Die höchste von drei Stufen, für herausragende Leistungen und Engagement in Mathematik, Informatik, Naturwissenschaften und Technik über die gesamte Schulzeit.\",\n      \"text\": [\n        \"Das Zertifikat wird mit dem Abitur an Schulen des MINT-EC-Netzwerks vergeben und ist von Kultusministerkonferenz und Hochschulrektorenkonferenz anerkannt. Damit gehörte ich zu den besten 5 % meines Jahrgangs.\"\n      ],\n      \"points\": [\n        \"Teilnahme am MINT-EC-Camp an der Frankfurt School of Finance & Management\"\n      ],\n      \"links\": [\n        {\n          \"label\": \"MINT-EC\",\n          \"url\": \"https://www.mint-ec.de/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"MINT-EC\",\n        \"title\": \"Zertifikat mit Auszeichnung; höchste von drei Stufen, Top 5 %\",\n        \"link\": 0\n      },\n      \"photo\": {\n        \"file\": \"mintec-camp.jpg\",\n        \"alt\": \"Gruppenbild beim MINT-EC-Camp an der Frankfurt School\",\n        \"focus\": \"50% 45%\"\n      },\n      \"logo\": \"mintec.png\"\n    },\n    {\n      \"id\": \"gcte\",\n      \"kind\": \"award\",\n      \"year\": 2026,\n      \"date\": \"2026\",\n      \"place\": \"Suzhou und Shanghai, China\",\n      \"tags\": [\n        \"Auszeichnung\",\n        \"Ausland\"\n      ],\n      \"title\": \"German-Chinese Talent Exchange\",\n      \"org\": \"Delegation der TU München\",\n      \"icon\": \"exchange\",\n      \"photo\": {\n        \"file\": \"china.jpg\",\n        \"alt\": \"Unsere Delegation in Suzhou\",\n        \"focus\": \"50% 50%\"\n      },\n      \"why\": \"Bei einer Aufnahmequote von 5 % als einer der besten Studierenden der TUM ausgewählt.\",\n      \"text\": [\n        \"Mit einer Delegation der TU München in Suzhou und Shanghai.\"\n      ],\n      \"points\": [],\n      \"links\": [],\n      \"cv\": {\n        \"org\": \"German-Chinese Talent Exchange\",\n        \"title\": \"Delegation nach Suzhou und Shanghai; 5 % Aufnahmequote\"\n      }\n    },\n    {\n      \"id\": \"dsa\",\n      \"kind\": \"award\",\n      \"year\": 2023,\n      \"date\": \"2023\",\n      \"tags\": [\n        \"Auszeichnung\"\n      ],\n      \"title\": \"Deutsche SchülerAkademie\",\n      \"org\": \"Von der Schule nominiert\",\n      \"logo\": \"dsa.svg\",\n      \"why\": \"Weniger als 1 % der Schülerinnen und Schüler in Deutschland werden ausgewählt.\",\n      \"text\": [\n        \"Die Deutsche SchülerAkademie ist ein Sommerprogramm von Bildung & Begabung für besonders leistungsfähige und motivierte Schülerinnen und Schüler.\"\n      ],\n      \"points\": [],\n      \"links\": [\n        {\n          \"label\": \"Deutsche SchülerAkademie\",\n          \"url\": \"https://www.deutsche-schuelerakademie.de/\"\n        }\n      ],\n      \"cv\": {\n        \"org\": \"Deutsche SchülerAkademie\",\n        \"title\": \"Von der Schule nominiert; unter 1 % ausgewählt\",\n        \"link\": 0\n      },\n      \"photo\": {\n        \"file\": \"dsa.jpg\",\n        \"alt\": \"Unsere Gruppe der Deutschen SchülerAkademie im Sonnenlicht\",\n        \"focus\": \"50% 45%\"\n      }\n    }\n  ]\n}\n", "/r/content/de/blog/just-paying-attention-how-to-understand-human-emotions.md": "---\ntitle: \"„Einfach Aufmerksamkeit schenken“ – Wie man menschliche Emotionen versteht\"\nslug: just-paying-attention-how-to-understand-human-emotions\ndate: 2026-12-03\nsummary: \"„Einfach Aufmerksamkeit schenken“ – Wie man menschliche Emotionen versteht\"\nkind: essay\ntopic: \"Potential vision for 2027\"\ntags: [\"Vision\"]\ndraft: false\n---\n## Einfach Aufmerksamkeit schenken\n\n*Gedanken eines Informatik- und BWL-Studenten auf dem Weg zum Experten für Computer Vision*\n\n------------------------------------------------------------------------\n\n### Warum Computer Vision\n\nIch interessiere mich derzeit für **Computer Vision**. Einer der besten Wege, in einem Fachgebiet zum Experten zu werden, ist, viel Zeit in dieses Thema zu investieren.\n\nFür mich als Person mit ADHS ist es sehr schwer, viel Zeit in ein einziges Thema zu investieren. Doch im Rückblick ist man immer dankbar für das, was man getan hat.\n\nNach der letzten CS188-Vorlesung\n\n*Nach der letzten CS188-Vorlesung.*\n\n### Regel Nr. 1\n\nIch habe gerade die letzte CS188-Vorlesung von Emma Pierson gehört. Die wichtigste Regel, die sie uns mitgegeben hat, war:\n\n> **Regel Nr. 1: Tu viel davon und werde darin richtig gut.**\n\nRichtig gut in etwas zu werden braucht Zeit, also investiere Zeit hinein. Jeden Tag sehe ich, dass es unzählige Dinge gibt, die man auf dieser Welt tun kann. Bleib einfach bei einer Sache. Man braucht etwa 10.000 Stunden, um darin gut zu werden.\n\nFolie: Regel Nr. 1, viel von dem tun, worin man richtig gut werden will\n\n*Ihre Folie: „\\#1 rule: Do A LOT of whatever you decide to excel at“.*\n\n### Was ich tun werde\n\nNächstes Jahr möchte ich voll in Computer Vision investieren. Diesen Samstag und Sonntag mache ich den ersten Schritt in diese Richtung: Ich möchte bei allen meinen I2DL-Programmieraufgaben vorankommen, die auf meiner Bucket List stehen.\n\n**Mein Plan für das nächste Jahr:**\n\n1.  Nur Dinge tun, die mit Computer Vision zu tun haben.\n2.  Lernen, wie man Modelle in diesem Bereich trainiert.\n3.  Mit Kunden über das Feld und über aktuelle Probleme sprechen.\n4.  Einfach viele Projekte in diesem Bereich umsetzen.\n", "/r/content/de/blog/what-it-means-to-be-an-entrepreneur.md": "---\ntitle: \"Was es bedeutet, Unternehmer zu sein\"\nslug: what-it-means-to-be-an-entrepreneur\ndate: 2026-11-16\nsummary: \"Was es bedeutet, Unternehmer zu sein\"\nkind: essay\ntags: [\"Einfach machen\"]\ndraft: false\n---\nLetzte Woche hatte ich ein Telefonat mit einem Freund, der im Silicon Valley arbeitet. Er hat in Deutschland studiert und ist später in die USA gezogen. Aus dem Gespräch habe ich ein paar Lehren mitgenommen, die ich hier festhalten möchte.\n\n## 1. Distribution ist der Engpass\n\nHeute ist es einfach, ein Produkt zu bauen. **Die Distribution ist der schwierige Teil.** Wenn du ein Produkt hast, bring es in größerem Maßstab heraus: Arbeite mit Influencern zusammen und schalte Werbung. Rückblickend habe ich das nicht genug getan, und es hat mich die Chance gekostet, zu skalieren.\n\n## 2. Mindset schlägt Abschlüsse\n\nDie Menschen, die im Silicon Valley erfolgreich sind, sind es wegen ihrer Haltung gegenüber der Welt. Mein Freund erzählte mir, dass er an der Universität nichts Wichtiges gelernt und sich alles Entscheidende selbst beigebracht hat. Um zu gewinnen, brauchst du die Einstellung, dass du **Dinge selbst verstehen kannst**, und du solltest nicht alles an KI-Tools auslagern.\n\n## 3. Denk, bis es wehtut\n\nDenk gründlich über Dinge nach und verstehe sie vollständig. Was bedeutet es eigentlich? **Denk, bis dein Gehirn wehtut.** Hinterfrage dein Umfeld, und zwar gründlich.\n\n## Kenne deine Zahlen\n\nEine weitere Lehre stammt aus meinem Kurs Technology Entrepreneurship in Berkeley. Er hat mir beigebracht, dass man seine Zahlen immer kennen sollte: Was kostet es, wenn du Maßnahme X ergreifst, und was bringt sie ein? Nicht alles muss am Anfang profitabel sein, aber du solltest wissen, wo du stehst.\n\nMein Gespür für Wachstum ist ganz gut, aber Zahlen (das heißt Tabellenkalkulationen) zeigen viel genauer, was funktioniert und was nicht.\n\n## Nächste Schritte für meinen letzten Monat hier\n\nIch glaube, es ist immer noch möglich, ein Praktikum zu finden, das im März beginnt, aber ich muss mich beeilen. Das suche ich:\n\n- **Dauer:** März bis Mai 2027\n- **Branche:** KI-Unternehmen\n- **Ort:** San Francisco\n- **Bereich:** Personalwesen\n\nZwei Unternehmen, die ich interessant finde, sind [Outship](https://www.linkedin.com/company/outship-ai/home/) und Clear.\n\nMachen wir weiter.\n", "/r/content/gedanken/test-gedanke-titel.md": "---\ntitle: \"test gedanke titel\"\nslug: test-gedanke-titel\ndate: 2026-11-15\nsummary: \"Das ist ein Test-Gedanke.\"\nkind: gedanke\ntopic: \"test theem\"\ntags: []\ndraft: false\n---\nDas ist ein Test-Gedanke.\n", "/r/src/i18n/dictionaries/ar.json": "{}", "/r/src/i18n/dictionaries/de.json": "{\n  \"meta\": {\n    \"description\": \"Jonas Juchelka baut Startups und studiert an der TU München, derzeit an der UC Berkeley. Projekte, Lebenslauf und Gedanken.\"\n  },\n  \"ui\": {\n    \"skip\": \"Zum Inhalt springen\",\n    \"homeAria\": \"Jonas Juchelka, zur Startseite\",\n    \"mainNav\": \"Hauptnavigation\",\n    \"contactAria\": \"Kontakt\",\n    \"legalAria\": \"Rechtliches\",\n    \"crumbsAria\": \"Brotkrumen\",\n    \"readingTime\": \"{n} Min. Lesezeit\",\n    \"badgeInfo\": \"Hinweis\",\n    \"badgeWarning\": \"Offen\",\n    \"nextLabel\": \"Als Nächstes\",\n    \"nextHint\": \"Einfach weiterscrollen\"\n  },\n  \"nav\": {\n    \"home\": \"Home\",\n    \"projects\": \"Projekte\",\n    \"blog\": \"Blog\",\n    \"contact\": \"Kontakt\",\n    \"private\": \"Login\",\n    \"menu\": \"Menü\",\n    \"menuOpen\": \"Menü öffnen\",\n    \"menuClose\": \"Menü schließen\"\n  },\n  \"lang\": {\n    \"label\": \"Sprache\",\n    \"more\": \"Weitere Sprachen (Live-Übersetzung)\",\n    \"choose\": \"Sprache wählen\",\n    \"translating\": \"Übersetze …\",\n    \"showOriginal\": \"Original anzeigen\",\n    \"notice\": \"Maschinell übersetzt mit Claude (Anthropic). Dazu wurde der Text dieser Seite an einen Übersetzungsdienst gesendet. Maßgeblich ist die deutsche Fassung.\",\n    \"error\": \"Übersetzung gerade nicht möglich. Bitte später erneut versuchen.\"\n  },\n  \"footer\": {\n    \"line\": \"Curious how the world works. Driven to make it better.\",\n    \"base\": \"Statische Website. Kein Tracking, keine Cookies.\",\n    \"rss\": \"RSS-Feed\",\n    \"imprint\": \"Impressum\",\n    \"privacy\": \"Datenschutz\",\n    \"contact\": \"Kontakt\"\n  },\n  \"home\": {\n    \"photoAlt\": \"Jonas Juchelka lächelt vor einer hellen Wand mit Blätterschatten\",\n    \"headline1\": \"Curious how the world works.\",\n    \"headline2\": \"Driven to make it\",\n    \"headline2Mark\": \"better\",\n    \"headline2End\": \".\",\n    \"ctaCv\": \"Mein CV\",\n    \"ctaContact\": \"Kontakt\",\n    \"mapTitle\": \"Hier war ich zu Hause\",\n    \"mapAria\": \"Weltkarte mit den Orten, an denen ich gelebt habe\",\n    \"blogTitle\": \"Blog\",\n    \"allPosts\": \"Alle Beiträge\",\n    \"projectsEyebrow\": \"Aktuelle Projekte\",\n    \"projectsPath\": \"Stationen der letzten Jahre\",\n    \"allProjects\": \"Alle Projekte und der ganze Lebenslauf\"\n  },\n  \"projects\": {\n    \"metaTitle\": \"Projekte und Lebenslauf\",\n    \"metaDesc\": \"Woran Jonas Juchelka gerade baut, und der Weg bis hierher: Studium, Arbeit, Gründen, Ausland, Stipendien.\",\n    \"eyebrow\": \"Projekte und Lebenslauf\",\n    \"title\": \"Projekte\",\n    \"lede\": \"Oben steht, woran ich gerade baue. Darunter der Weg bis hierher.\",\n    \"pdf\": \"Lebenslauf als PDF\",\n    \"pinned\": \"Angepinnt\",\n    \"pinnedTitle\": \"Aktuelle Projekte\",\n    \"open\": \"Ansehen\",\n    \"feedback\": \"Feedback geben\",\n    \"pathTitle\": \"Der Weg bis hierher\",\n    \"count\": \"{n} Stationen\",\n    \"countOne\": \"1 Station\",\n    \"filterAria\": \"Nach Thema filtern\",\n    \"placeFilter\": \"Ort: {name}\",\n    \"clearPlace\": \"Ortsfilter aufheben\",\n    \"awardsTitle\": \"Stipendien und Auszeichnungen\",\n    \"why\": \"Das Wichtigste\",\n    \"did\": \"Was ich gemacht habe\",\n    \"more\": \"Weiterlesen\",\n    \"back\": \"Zurück\",\n    \"backTo\": \"Zurück zu {name}\",\n    \"close\": \"Schließen\",\n    \"station\": \"Station\",\n    \"place\": \"Ort\",\n    \"showInCv\": \"Im Lebenslauf zeigen\",\n    \"noStations\": \"Hier ist noch keine Station eingetragen.\",\n    \"now\": \"Aktuell\",\n    \"home\": \"Zuhause\",\n    \"tabsAria\": \"Aktuelle Projekte\"\n  },\n  \"blog\": {\n    \"metaTitle\": \"Blog\",\n    \"metaDesc\": \"Artikel und Notizen von Jonas Juchelka.\",\n    \"eyebrow\": \"Notizen\",\n    \"title\": \"Blog\",\n    \"emptyTitle\": \"Noch nichts veröffentlicht.\",\n    \"emptyBefore\": \"Hier erscheinen Texte aus Studium und Praxis, sobald sie fertig sind, nicht früher. Wer nichts verpassen will, abonniert den\",\n    \"emptyLink\": \"RSS-Feed\",\n    \"emptyAfter\": \".\",\n    \"articleEyebrow\": \"Artikel\",\n    \"toc\": \"Inhalt\",\n    \"filter\": \"Filter\",\n    \"search\": \"Suchen\",\n    \"searchOpen\": \"Suche öffnen\",\n    \"searchAria\": \"Beiträge durchsuchen\",\n    \"format\": \"Format\",\n    \"category\": \"Kategorie\",\n    \"tagsLabel\": \"Tags\",\n    \"year\": \"Jahr\",\n    \"view\": \"Ansicht\",\n    \"all\": \"Alle\",\n    \"essays\": \"Essays\",\n    \"thoughts\": \"Gedanken\",\n    \"thought\": \"Gedanke\",\n    \"isNew\": \"Neu\",\n    \"preview\": \"Vorschau\",\n    \"list\": \"Liste\",\n    \"reset\": \"Filter zurücksetzen\",\n    \"resetShort\": \"Zurücksetzen\",\n    \"collapse\": \"Einklappen\",\n    \"toggleFilter\": \"Filter ein- oder ausklappen\",\n    \"none\": \"Keine Beiträge für diese Filter.\",\n    \"countOne\": \"Beitrag\",\n    \"countMany\": \"Beiträge\",\n    \"activeFilters\": \"aktiv\",\n    \"readShort\": \"ca. {n} Min.\",\n    \"showFull\": \"Ganzen Gedanken zeigen\",\n    \"close\": \"Schließen\",\n    \"back\": \"Blog\",\n    \"pdf\": \"PDF\",\n    \"next\": \"Nächster Beitrag\",\n    \"themeDark\": \"Dunkles Design\",\n    \"themeLight\": \"Helles Design\",\n    \"translatedNote\": \"Automatisch übersetzt. Original: {lang}.\",\n    \"readOriginal\": \"Original lesen\",\n    \"readTranslation\": \"Übersetzung lesen\"\n  },\n  \"contact\": {\n    \"metaTitle\": \"Kontakt\",\n    \"metaDesc\": \"Kontakt zu Jonas Juchelka per E-Mail, Termin, LinkedIn oder GitHub.\",\n    \"title\": \"Schreib mir.\",\n    \"mailAlt\": \"Meine E-Mail-Adresse, als Bild, damit Bots sie nicht einfach lesen\",\n    \"copy\": \"Kopieren\",\n    \"copied\": \"Kopiert\",\n    \"copyFail\": \"Bitte abtippen\",\n    \"write\": \"Mail schreiben\",\n    \"book\": \"Termin buchen\",\n    \"photoAlt\": \"Jonas Juchelka\",\n    \"backHome\": \"Zur Startseite\"\n  },\n  \"login\": {\n    \"metaTitle\": \"Login\",\n    \"metaDesc\": \"Login zum privaten, per Passkey geschützten Bereich.\",\n    \"eyebrow\": \"Privater Bereich\",\n    \"title\": \"Login\",\n    \"lede\": \"Der private Bereich ist nur für eingeladene Personen. Die Anmeldung läuft ausschließlich über Passkeys.\",\n    \"button\": \"Mit Passkey anmelden\",\n    \"notReadyTitle\": \"Noch nicht eingerichtet\",\n    \"notReady\": \"Die private Anwendung hat noch keine feste Produktionsadresse. Sobald sie steht, führt diese Seite direkt dorthin.\",\n    \"fact1Bold\": \"Nur mit Passkey.\",\n    \"fact1\": \"Kein Passwort, kein Social Login, kein Link per E-Mail.\",\n    \"fact2Bold\": \"Nur mit Einladung.\",\n    \"fact2\": \"Eine öffentliche Registrierung gibt es nicht.\",\n    \"fact3Bold\": \"Getrennt.\",\n    \"fact3\": \"Anmeldung und Daten liegen nur in der privaten Anwendung, nicht auf dieser Website.\",\n    \"backHome\": \"Zur Startseite\"\n  },\n  \"legal\": {\n    \"eyebrow\": \"Rechtliches\",\n    \"authoritative\": \"Rechtlich maßgeblich ist die deutsche Fassung dieser Seite.\",\n    \"imprint\": {\n      \"metaTitle\": \"Impressum\",\n      \"metaDesc\": \"Anbieterkennzeichnung, derzeit unvollständig.\",\n      \"noticeTitle\": \"Unvollständig: offener Produktionspunkt\",\n      \"notice\": \"Eine ladungsfähige Anschrift liegt noch nicht vor und wird hier nicht erfunden. Dieses Impressum ist deshalb noch nicht vollständig.\",\n      \"responsible\": \"Verantwortlich\",\n      \"contact\": \"Kontakt\",\n      \"email\": \"E-Mail:\"\n    },\n    \"privacy\": {\n      \"metaTitle\": \"Datenschutz\",\n      \"metaDesc\": \"Welche Daten beim Besuch dieser Website anfallen.\",\n      \"noticeTitle\": \"Entwurf: rechtliche Prüfung offen\",\n      \"notice\": \"Diese Angaben beschreiben die tatsächlich eingerichtete Technik. Eine vollständige, rechtlich geprüfte Erklärung inklusive Anschrift des Verantwortlichen steht noch aus.\",\n      \"hostingTitle\": \"Hosting\",\n      \"hosting\": \"Die Website wird als statische Dateien über GitHub Pages ausgeliefert. Beim Abruf verarbeitet GitHub technisch notwendige Verbindungsdaten wie die IP-Adresse. Auf diese Verarbeitung habe ich keinen Einfluss über die Konfiguration hinaus.\",\n      \"notTitle\": \"Was diese Website nicht tut\",\n      \"not1\": \"Keine Cookies, kein Tracking, keine Analyse- oder Marketingdienste.\",\n      \"not2\": \"Keine extern geladenen Schriften oder Skripte von Drittanbietern.\",\n      \"not3\": \"Kein Kontaktformular. Eine E-Mail verarbeitet Ihr und mein E-Mail-Anbieter.\",\n      \"translationTitle\": \"Übersetzung\",\n      \"translation1\": \"Die Sprachen der Sprachauswahl sind vorab übersetzt und werden als statische Dateien ausgeliefert. Dabei werden keine Daten an Dritte gesendet.\",\n      \"translation2\": \"Nur wenn Sie unter „Weitere Sprachen“ aktiv eine Live-Übersetzung auslösen, wird der sichtbare Text der aktuellen Seite an einen Übersetzungsdienst gesendet, der ihn mit der Claude API von Anthropic übersetzt. Zusätzlich verarbeitet der Betreiber des Dienstes technisch notwendige Verbindungsdaten wie die IP-Adresse. Es werden weder Cookies gesetzt noch Daten dauerhaft gespeichert. Ohne Ihre Auslösung findet kein Abruf statt.\",\n      \"themeTitle\": \"Helles und dunkles Design\",\n      \"theme\": \"Wenn Sie das dunkle Design einschalten, merkt sich Ihr Browser diese Wahl im lokalen Speicher (localStorage), damit sie beim nächsten Besuch gilt. Der Eintrag bleibt auf Ihrem Gerät, wird nicht an einen Server gesendet und lässt sich über die Browsereinstellungen löschen.\",\n      \"privateTitle\": \"Privater Bereich\",\n      \"private\": \"Der per Passkey geschützte Bereich ist eine getrennte Anwendung mit eigener Datenschutzerklärung. Diese öffentliche Website überträgt keine Daten dorthin.\"\n    }\n  },\n  \"notFound\": {\n    \"title\": \"Seite nicht gefunden\",\n    \"heading\": \"Diese Seite gibt es hier nicht.\",\n    \"lede\": \"Vielleicht wurde sie verschoben, vielleicht war die Adresse nie richtig. Von hier geht es weiter:\",\n    \"home\": \"Home\"\n  }\n}\n", "/r/src/i18n/dictionaries/en.json": "{}", "/r/src/i18n/dictionaries/es.json": "{}", "/r/src/i18n/dictionaries/fr.json": "{}", "/r/src/i18n/dictionaries/hi.json": "{}", "/r/src/i18n/dictionaries/it.json": "{}", "/r/src/i18n/dictionaries/ja.json": "{}", "/r/src/i18n/dictionaries/ko.json": "{}", "/r/src/i18n/dictionaries/nl.json": "{}", "/r/src/i18n/dictionaries/pl.json": "{}", "/r/src/i18n/dictionaries/pt.json": "{}", "/r/src/i18n/dictionaries/ru.json": "{}", "/r/src/i18n/dictionaries/tr.json": "{}", "/r/src/i18n/dictionaries/uk.json": "{}", "/r/src/i18n/dictionaries/zh.json": "{}" };
const D = d => [...new Set(Object.keys(F).filter(k => k.startsWith(d + "/")).map(k => k.slice(d.length + 1).split("/")[0]))];
const o = { readFileSync(p) { if (!(p in F))
        throw new Error("ENOENT " + p); return F[p]; }, existsSync: p => p in F || D(p).length > 0, readdirSync: (d, x) => D(d).map(n => x?.withFileTypes ? { name: n, isDirectory: () => !((d + "/" + n) in F), isFile: () => (d + "/" + n) in F } : n), statSync: () => ({ isDirectory: () => false }) };
exports.default = o;
exports.readFileSync = o.readFileSync, exports.existsSync = o.existsSync, exports.readdirSync = o.readdirSync, exports.statSync = o.statSync;

};
__m["i18n_config_ts.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RTL_ENGLISH_NAMES = exports.LIVE_LANGUAGES = exports.PREBUILT_CODES = exports.LANGUAGES = exports.DEFAULT_LOCALE = void 0;
exports.localePath = localePath;
exports.stripLocale = stripLocale;
/** Client-safe language catalogue. No fs access here. German stays at "/", every other language lives under "/<code>/". */
exports.DEFAULT_LOCALE = "de";
/** Languages that can have static pages. A language is only published if its dictionary file exists. */
exports.LANGUAGES = {
    de: { name: "Deutsch", english: "German", og: "de_DE" },
    en: { name: "English", english: "English", og: "en_US" },
    es: { name: "Español", english: "Spanish", og: "es_ES" },
    fr: { name: "Français", english: "French", og: "fr_FR" },
    it: { name: "Italiano", english: "Italian", og: "it_IT" },
    pt: { name: "Português", english: "Portuguese", og: "pt_PT" },
    nl: { name: "Nederlands", english: "Dutch", og: "nl_NL" },
    pl: { name: "Polski", english: "Polish", og: "pl_PL" },
    tr: { name: "Türkçe", english: "Turkish", og: "tr_TR" },
    ru: { name: "Русский", english: "Russian", og: "ru_RU" },
    uk: { name: "Українська", english: "Ukrainian", og: "uk_UA" },
    zh: { name: "中文", english: "Chinese (Simplified)", og: "zh_CN" },
    ja: { name: "日本語", english: "Japanese", og: "ja_JP" },
    ko: { name: "한국어", english: "Korean", og: "ko_KR" },
    ar: { name: "العربية", english: "Arabic", og: "ar_AR", rtl: true },
    hi: { name: "हिन्दी", english: "Hindi", og: "hi_IN" },
};
/** Languages the build script translates in advance (everything except German source and the hand-written English). */
exports.PREBUILT_CODES = Object.keys(exports.LANGUAGES).filter((c) => c !== "de" && c !== "en");
/** Offered in the live-translation menu. Any other language can be typed in. */
exports.LIVE_LANGUAGES = [
    "Afrikaans", "Albanian", "Amharic", "Armenian", "Azerbaijani", "Basque", "Belarusian", "Bengali", "Bosnian", "Bulgarian",
    "Catalan", "Croatian", "Czech", "Danish", "Estonian", "Filipino", "Finnish", "Galician", "Georgian", "Greek", "Gujarati",
    "Hebrew", "Hungarian", "Icelandic", "Indonesian", "Irish", "Kannada", "Kazakh", "Latvian", "Lithuanian", "Macedonian",
    "Malay", "Malayalam", "Marathi", "Mongolian", "Nepali", "Norwegian", "Persian", "Punjabi", "Romanian", "Serbian",
    "Sinhala", "Slovak", "Slovenian", "Swahili", "Swedish", "Tamil", "Telugu", "Thai", "Urdu", "Uzbek", "Vietnamese", "Welsh", "Zulu",
];
exports.RTL_ENGLISH_NAMES = ["Arabic", "Hebrew", "Persian", "Urdu"];
function localePath(lang, path) {
    if (lang === exports.DEFAULT_LOCALE)
        return path;
    return path === "/" ? `/${lang}/` : `/${lang}${path}`;
}
/** Remove a leading "/<lang>" from a pathname (works for the current language and any known code). */
function stripLocale(pathname) {
    const m = pathname.match(/^\/([a-z]{2,3})(\/.*)?$/);
    if (m && m[1] in exports.LANGUAGES && m[1] !== exports.DEFAULT_LOCALE)
        return m[2] ?? "/";
    return pathname;
}

};
__m["i18n_dictionaries_de_json.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    "meta": {
        "description": "Jonas Juchelka baut Startups und studiert an der TU München, derzeit an der UC Berkeley. Projekte, Lebenslauf und Gedanken."
    },
    "ui": {
        "skip": "Zum Inhalt springen",
        "homeAria": "Jonas Juchelka, zur Startseite",
        "mainNav": "Hauptnavigation",
        "contactAria": "Kontakt",
        "legalAria": "Rechtliches",
        "crumbsAria": "Brotkrumen",
        "readingTime": "{n} Min. Lesezeit",
        "badgeInfo": "Hinweis",
        "badgeWarning": "Offen",
        "nextLabel": "Als Nächstes",
        "nextHint": "Einfach weiterscrollen"
    },
    "nav": {
        "home": "Home",
        "projects": "Projekte",
        "blog": "Blog",
        "contact": "Kontakt",
        "private": "Login",
        "menu": "Menü",
        "menuOpen": "Menü öffnen",
        "menuClose": "Menü schließen"
    },
    "lang": {
        "label": "Sprache",
        "more": "Weitere Sprachen (Live-Übersetzung)",
        "choose": "Sprache wählen",
        "translating": "Übersetze …",
        "showOriginal": "Original anzeigen",
        "notice": "Maschinell übersetzt mit Claude (Anthropic). Dazu wurde der Text dieser Seite an einen Übersetzungsdienst gesendet. Maßgeblich ist die deutsche Fassung.",
        "error": "Übersetzung gerade nicht möglich. Bitte später erneut versuchen."
    },
    "footer": {
        "line": "Curious how the world works. Driven to make it better.",
        "base": "Statische Website. Kein Tracking, keine Cookies.",
        "rss": "RSS-Feed",
        "imprint": "Impressum",
        "privacy": "Datenschutz",
        "contact": "Kontakt"
    },
    "home": {
        "photoAlt": "Jonas Juchelka lächelt vor einer hellen Wand mit Blätterschatten",
        "headline1": "Curious how the world works.",
        "headline2": "Driven to make it",
        "headline2Mark": "better",
        "headline2End": ".",
        "ctaCv": "Mein CV",
        "ctaContact": "Kontakt",
        "mapTitle": "Hier war ich zu Hause",
        "mapAria": "Weltkarte mit den Orten, an denen ich gelebt habe",
        "blogTitle": "Blog",
        "allPosts": "Alle Beiträge",
        "projectsEyebrow": "Aktuelle Projekte",
        "projectsPath": "Stationen der letzten Jahre",
        "allProjects": "Alle Projekte und der ganze Lebenslauf"
    },
    "projects": {
        "metaTitle": "Projekte und Lebenslauf",
        "metaDesc": "Woran Jonas Juchelka gerade baut, und der Weg bis hierher: Studium, Arbeit, Gründen, Ausland, Stipendien.",
        "eyebrow": "Projekte und Lebenslauf",
        "title": "Projekte",
        "lede": "Oben steht, woran ich gerade baue. Darunter der Weg bis hierher.",
        "pdf": "Lebenslauf als PDF",
        "pinned": "Angepinnt",
        "pinnedTitle": "Aktuelle Projekte",
        "open": "Ansehen",
        "feedback": "Feedback geben",
        "pathTitle": "Der Weg bis hierher",
        "count": "{n} Stationen",
        "countOne": "1 Station",
        "filterAria": "Nach Thema filtern",
        "placeFilter": "Ort: {name}",
        "clearPlace": "Ortsfilter aufheben",
        "awardsTitle": "Stipendien und Auszeichnungen",
        "why": "Das Wichtigste",
        "did": "Was ich gemacht habe",
        "more": "Weiterlesen",
        "back": "Zurück",
        "backTo": "Zurück zu {name}",
        "close": "Schließen",
        "station": "Station",
        "place": "Ort",
        "showInCv": "Im Lebenslauf zeigen",
        "noStations": "Hier ist noch keine Station eingetragen.",
        "now": "Aktuell",
        "home": "Zuhause",
        "tabsAria": "Aktuelle Projekte"
    },
    "blog": {
        "metaTitle": "Blog",
        "metaDesc": "Artikel und Notizen von Jonas Juchelka.",
        "eyebrow": "Notizen",
        "title": "Blog",
        "emptyTitle": "Noch nichts veröffentlicht.",
        "emptyBefore": "Hier erscheinen Texte aus Studium und Praxis, sobald sie fertig sind, nicht früher. Wer nichts verpassen will, abonniert den",
        "emptyLink": "RSS-Feed",
        "emptyAfter": ".",
        "articleEyebrow": "Artikel",
        "toc": "Inhalt",
        "filter": "Filter",
        "search": "Suchen",
        "searchOpen": "Suche öffnen",
        "searchAria": "Beiträge durchsuchen",
        "format": "Format",
        "category": "Kategorie",
        "tagsLabel": "Tags",
        "year": "Jahr",
        "view": "Ansicht",
        "all": "Alle",
        "essays": "Essays",
        "thoughts": "Gedanken",
        "thought": "Gedanke",
        "isNew": "Neu",
        "preview": "Vorschau",
        "list": "Liste",
        "reset": "Filter zurücksetzen",
        "resetShort": "Zurücksetzen",
        "collapse": "Einklappen",
        "toggleFilter": "Filter ein- oder ausklappen",
        "none": "Keine Beiträge für diese Filter.",
        "countOne": "Beitrag",
        "countMany": "Beiträge",
        "activeFilters": "aktiv",
        "readShort": "ca. {n} Min.",
        "showFull": "Ganzen Gedanken zeigen",
        "close": "Schließen",
        "back": "Blog",
        "pdf": "PDF",
        "next": "Nächster Beitrag",
        "themeDark": "Dunkles Design",
        "themeLight": "Helles Design",
        "translatedNote": "Automatisch übersetzt. Original: {lang}.",
        "readOriginal": "Original lesen",
        "readTranslation": "Übersetzung lesen"
    },
    "contact": {
        "metaTitle": "Kontakt",
        "metaDesc": "Kontakt zu Jonas Juchelka per E-Mail, Termin, LinkedIn oder GitHub.",
        "title": "Schreib mir.",
        "mailAlt": "Meine E-Mail-Adresse, als Bild, damit Bots sie nicht einfach lesen",
        "copy": "Kopieren",
        "copied": "Kopiert",
        "copyFail": "Bitte abtippen",
        "write": "Mail schreiben",
        "book": "Termin buchen",
        "photoAlt": "Jonas Juchelka",
        "backHome": "Zur Startseite"
    },
    "login": {
        "metaTitle": "Login",
        "metaDesc": "Login zum privaten, per Passkey geschützten Bereich.",
        "eyebrow": "Privater Bereich",
        "title": "Login",
        "lede": "Der private Bereich ist nur für eingeladene Personen. Die Anmeldung läuft ausschließlich über Passkeys.",
        "button": "Mit Passkey anmelden",
        "notReadyTitle": "Noch nicht eingerichtet",
        "notReady": "Die private Anwendung hat noch keine feste Produktionsadresse. Sobald sie steht, führt diese Seite direkt dorthin.",
        "fact1Bold": "Nur mit Passkey.",
        "fact1": "Kein Passwort, kein Social Login, kein Link per E-Mail.",
        "fact2Bold": "Nur mit Einladung.",
        "fact2": "Eine öffentliche Registrierung gibt es nicht.",
        "fact3Bold": "Getrennt.",
        "fact3": "Anmeldung und Daten liegen nur in der privaten Anwendung, nicht auf dieser Website.",
        "backHome": "Zur Startseite"
    },
    "legal": {
        "eyebrow": "Rechtliches",
        "authoritative": "Rechtlich maßgeblich ist die deutsche Fassung dieser Seite.",
        "imprint": {
            "metaTitle": "Impressum",
            "metaDesc": "Anbieterkennzeichnung, derzeit unvollständig.",
            "noticeTitle": "Unvollständig: offener Produktionspunkt",
            "notice": "Eine ladungsfähige Anschrift liegt noch nicht vor und wird hier nicht erfunden. Dieses Impressum ist deshalb noch nicht vollständig.",
            "responsible": "Verantwortlich",
            "contact": "Kontakt",
            "email": "E-Mail:"
        },
        "privacy": {
            "metaTitle": "Datenschutz",
            "metaDesc": "Welche Daten beim Besuch dieser Website anfallen.",
            "noticeTitle": "Entwurf: rechtliche Prüfung offen",
            "notice": "Diese Angaben beschreiben die tatsächlich eingerichtete Technik. Eine vollständige, rechtlich geprüfte Erklärung inklusive Anschrift des Verantwortlichen steht noch aus.",
            "hostingTitle": "Hosting",
            "hosting": "Die Website wird als statische Dateien über GitHub Pages ausgeliefert. Beim Abruf verarbeitet GitHub technisch notwendige Verbindungsdaten wie die IP-Adresse. Auf diese Verarbeitung habe ich keinen Einfluss über die Konfiguration hinaus.",
            "notTitle": "Was diese Website nicht tut",
            "not1": "Keine Cookies, kein Tracking, keine Analyse- oder Marketingdienste.",
            "not2": "Keine extern geladenen Schriften oder Skripte von Drittanbietern.",
            "not3": "Kein Kontaktformular. Eine E-Mail verarbeitet Ihr und mein E-Mail-Anbieter.",
            "translationTitle": "Übersetzung",
            "translation1": "Die Sprachen der Sprachauswahl sind vorab übersetzt und werden als statische Dateien ausgeliefert. Dabei werden keine Daten an Dritte gesendet.",
            "translation2": "Nur wenn Sie unter „Weitere Sprachen“ aktiv eine Live-Übersetzung auslösen, wird der sichtbare Text der aktuellen Seite an einen Übersetzungsdienst gesendet, der ihn mit der Claude API von Anthropic übersetzt. Zusätzlich verarbeitet der Betreiber des Dienstes technisch notwendige Verbindungsdaten wie die IP-Adresse. Es werden weder Cookies gesetzt noch Daten dauerhaft gespeichert. Ohne Ihre Auslösung findet kein Abruf statt.",
            "themeTitle": "Helles und dunkles Design",
            "theme": "Wenn Sie das dunkle Design einschalten, merkt sich Ihr Browser diese Wahl im lokalen Speicher (localStorage), damit sie beim nächsten Besuch gilt. Der Eintrag bleibt auf Ihrem Gerät, wird nicht an einen Server gesendet und lässt sich über die Browsereinstellungen löschen.",
            "privateTitle": "Privater Bereich",
            "private": "Der per Passkey geschützte Bereich ist eine getrennte Anwendung mit eigener Datenschutzerklärung. Diese öffentliche Website überträgt keine Daten dorthin."
        }
    },
    "notFound": {
        "title": "Seite nicht gefunden",
        "heading": "Diese Seite gibt es hier nicht.",
        "lede": "Vielleicht wurde sie verschoben, vielleicht war die Adresse nie richtig. Von hier geht es weiter:",
        "home": "Home"
    }
};

};
__m["lib_cv_shared_ts.js"]=function(module,exports,require){"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MEDIA = void 0;
exports.logoBox = logoBox;
// Teil des Lebenslaufs, den auch Client-Komponenten brauchen (keine Dateizugriffe). Daten: src/lib/cv.ts.
const data_logos_json_js_1 = __importDefault(require("data_logos_json.js"));
/** Größe des Logos im Feld (Breite/Höhe in Prozent), damit alle Logos gleich schwer wirken. Siehe docs/style-guide.md. */
function logoBox(file) {
    if (!file)
        return undefined;
    const f = data_logos_json_js_1.default[file];
    return f ? `${f[0]}% ${f[1]}%` : undefined;
}
exports.MEDIA = "./media";

};
__m["lib_cv_ts.js"]=function(module,exports,require){"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCv = getCv;
exports.project = project;
exports.mapPlaces = mapPlaces;
// Lebenslauf (Projekte-Seite, Karte, PDF). Quelle: content/cv.json (Deutsch). Übersetzungen liegen in
// content/<lang>/cv.json mit derselben Form; fehlt eine oder passt sie nicht, gilt die deutsche Fassung.
// Gepflegt wird die Datei im privaten Bereich (Stationen) oder direkt im Repo.
const fs_js_1 = __importDefault(require("fs.js"));
const path_js_1 = __importDefault(require("path.js"));
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
__exportStar(require("lib_cv_shared_ts.js"), exports);
const CONTENT = path_js_1.default.join(process.cwd(), "content");
const cache = new Map();
function sameShape(a, b) {
    if (typeof a === "string")
        return typeof b === "string" && b.trim().length > 0;
    if (Array.isArray(a))
        return Array.isArray(b) && a.length === b.length && a.every((v, i) => sameShape(v, b[i]));
    if (a && typeof a === "object") {
        if (!b || typeof b !== "object")
            return false;
        const ka = Object.keys(a).sort().join(), kb = Object.keys(b).sort().join();
        return ka === kb && Object.keys(a).every((k) => sameShape(a[k], b[k]));
    }
    return typeof a === typeof b;
}
function read(file) {
    try {
        return JSON.parse(fs_js_1.default.readFileSync(file, "utf8"));
    }
    catch {
        return null;
    }
}
/** Lebenslauf in der gewünschten Sprache. Stationen sind nach Jahr absteigend sortiert, sonst in Dateireihenfolge. */
function getCv(lang = i18n_config_ts_js_1.DEFAULT_LOCALE) {
    const hit = cache.get(lang);
    if (hit)
        return hit;
    const base = read(path_js_1.default.join(CONTENT, "cv.json"));
    if (!base)
        throw new Error("content/cv.json fehlt oder ist ungültig");
    let cv = base;
    if (lang !== i18n_config_ts_js_1.DEFAULT_LOCALE) {
        const tr = read(path_js_1.default.join(CONTENT, lang, "cv.json"));
        // Übersetzung nur übernehmen, wenn sie zur aktuellen deutschen Fassung passt (gleiche Stationen, gleiche Form).
        if (tr && sameShape(base, tr))
            cv = tr;
    }
    const order = new Map(cv.entries.map((e, i) => [e.id, i]));
    const entries = [...cv.entries].sort((a, b) => b.year - a.year || (order.get(a.id) - order.get(b.id)));
    const out = { places: cv.places, entries };
    cache.set(lang, out);
    return out;
}
// Winkel-Tripel-Projektion, gleiche Formel wie beim Erzeugen der Karte (public/media/welt.svg, viewBox 0 0 1000 611).
const C1 = 2 / Math.PI;
function wt(lon, lat) {
    const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180;
    const a = Math.acos(Math.max(-1, Math.min(1, Math.cos(p) * Math.cos(l / 2))));
    const s = a > 1e-9 ? Math.sin(a) / a : 1;
    return [0.5 * (l * C1 + (2 * Math.cos(p) * Math.sin(l / 2)) / s), 0.5 * (p + Math.sin(p) / s)];
}
const XM = wt(180, 0)[0], YM = wt(0, 90)[1];
function project(lat, lon) {
    const [x, y] = wt(lon, lat);
    return { x: Math.round(((x + XM) / (2 * XM)) * 10000) / 100, y: Math.round(((YM - y) / (2 * YM)) * 10000) / 100 };
}
function mapPlaces(cv) {
    return Object.entries(cv.places).map(([key, p]) => ({ ...p, key, ...project(p.lat, p.lon), count: cv.entries.filter((e) => e.loc === key).length }));
}

};
__m["lib_globe_ts.js"]=function(module,exports,require){"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.REST = exports.RADIUS = void 0;
exports.project = project;
exports.createGlobe = createGlobe;
// Erde aus Punkten, direkt in WebGL (keine Bibliothek). Siehe docs/style-guide.md, Abschnitt 6a „Globus“.
// Aufbau in Schichten, damit später Bögen zwischen den Orten (über `project`) oder ein anderer Anfang der Punkte
// (Attribut a_from, z. B. aus dem Logo) dazukommen können, ohne den Rest zu ändern.
//   1. Kugel: eine Fläche mit weichem Rand (Königsblau, Himmelblau)
//   2. Punkte: Fibonacci-Spirale; Land hell und von vorn gut lesbar, Meer nur als feiner Schimmer am Rand
// Die Lage der Punkte geht einmal an die Grafikkarte, danach pro Bild nur wenige Werte.
const data_globe_land_json_js_1 = __importDefault(require("data_globe_land_json.js"));
const RAD = Math.PI / 180;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Kameraabstand in Kugelradien: leichte Perspektive. */
const CAM = 6;
/** Kugelradius im Verhältnis zur halben Bildbreite. */
exports.RADIUS = 0.8;
/** Anfang: über dem Atlantik, damit alle Orte von Berkeley bis Juja zu sehen sind. */
exports.REST = { lat: 30, lon: -38 };
const SWAY = 26, SWAY_S = 46;
const clampLat = (v) => Math.max(-70, Math.min(70, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** Ort auf der Kugel in Bildkoordinaten (−1 bis 1, y nach oben). `h` ist die Höhe über dem Boden (1 = Boden). z > 0: vorn. */
function project(at, view, h = 1) {
    const p = at.lat * RAD, l = (at.lon - view.lon) * RAD, p0 = view.lat * RAD;
    const x = Math.cos(p) * Math.sin(l);
    const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
    const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    const s = (CAM / (CAM - z * h)) * exports.RADIUS * h;
    return { x: x * s, y: y * s, z };
}
const HEAD = `precision highp float;
`;
const DOT_VS = `${HEAD}
attribute vec4 a_pos;   // xyz auf der Kugel, w: 1 = Land, 0 = Meer
attribute vec3 a_from;  // Anfang der Einblendung
attribute float a_rnd;
uniform mat3 u_rot;
uniform float u_in, u_px, u_dpr;
uniform vec4 u_focus;
varying vec4 v_col;
varying float v_soft;
const vec3 HIMMEL = vec3(.455,.686,.859), BABY = vec3(.51,.769,.961), WEISS = vec3(.98);
void main(){
  float t = clamp(u_in * 1.7 - a_rnd * .7, 0., 1.);
  t = 1. - pow(1. - t, 3.);
  vec3 n = u_rot * a_pos.xyz;
  vec3 p = u_rot * mix(a_from, a_pos.xyz, t);
  float s = ${CAM.toFixed(1)} / (${CAM.toFixed(1)} - p.z);
  gl_Position = vec4(p.xy * s * ${exports.RADIUS.toFixed(2)}, 0., 1.);
  float land = a_pos.w;
  float rim = pow(1. - abs(n.z), 2.4);
  float light = clamp(dot(n, normalize(vec3(-.55, .6, .6))), 0., 1.);
  float near = smoothstep(.9925, .9995, dot(a_pos.xyz, u_focus.xyz)) * u_focus.w;
  float front = smoothstep(-.02, .16, n.z);
  float a = land > .5 ? mix(.05, .5 + .5 * light, front) : (.05 + .5 * rim) * mix(.2, 1., front);
  a *= mix(1., mix(.5, 1., smoothstep(0., .55, n.z)), land); // zum Rand hin liegen die Punkte dichter
  a = min(1., a + near * land * .5) * t;
  vec3 c = mix(HIMMEL, BABY, light);
  c = mix(c, WEISS, clamp(pow(light, 3.) * .55 * land + near * .8, 0., 1.));
  v_col = vec4(c * a, a);
  gl_PointSize = max(1.2 * u_dpr, u_px * s * (land > .5 ? .64 + .2 * near : .34) * mix(.75, 1., front));
  v_soft = max(.3, 2. / gl_PointSize);
}`;
const DOT_FS = `${HEAD}
varying vec4 v_col;
varying float v_soft;
void main(){
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = v_col * (1. - smoothstep(1. - v_soft, 1., d));
}`;
const BALL_VS = `${HEAD}
attribute vec2 a_q;
varying vec2 v_p;
void main(){ v_p = a_q; gl_Position = vec4(a_q, 0., 1.); }`;
const BALL_FS = `${HEAD}
varying vec2 v_p;
uniform float u_in, u_px;
const vec3 HIMMEL = vec3(.455,.686,.859), BABY = vec3(.51,.769,.961), KOENIG = vec3(.11,.169,.212);
void main(){
  float k = ${(exports.RADIUS * CAM / Math.sqrt(CAM * CAM - 1)).toFixed(4)};
  float r = length(v_p) / k;
  float side = .55 + .45 * dot(normalize(v_p + 1e-5), normalize(vec2(-.55, .6)));
  float fade = smoothstep(0., .7, u_in);
  float inside = 1. - smoothstep(1. - 2. / u_px, 1., r);
  float z = sqrt(max(0., 1. - r * r));
  vec3 body = mix(KOENIG * .62, KOENIG * 1.25, clamp(dot(vec3(v_p / k, z), normalize(vec3(-.55, .6, .6))), 0., 1.));
  body += HIMMEL * pow(1. - z, 3.2) * .55 * side;
  float halo = exp(-max(0., r - 1.) * 15.) * (1. - inside) * .34 * side * smoothstep(1.25, 1.08, r);
  gl_FragColor = vec4(body * inside + BABY * halo, inside + halo) * fade;
}`;
function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
        throw new Error(gl.getProgramInfoLog(p) ?? "WebGL");
    return p;
}
/** Punkte der Fibonacci-Kugel; vom Meer nur jeder dritte. Gleiche Formel wie in scripts/globe-dots.mjs. */
function dots() {
    const raw = atob(data_globe_land_json_js_1.default.land), n = data_globe_land_json_js_1.default.n;
    const out = [];
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
        const land = (raw.charCodeAt(i >> 3) >> (i & 7)) & 1;
        if (!land && i % 3)
            continue;
        const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = (i * GOLDEN) % (2 * Math.PI);
        const x = r * Math.sin(a), z = r * Math.cos(a);
        const far = 1.05 + rnd() * 0.55; // Anfang: Staub knapp außerhalb der Kugel
        out.push(x, y, z, land, x * far, y * far, z * far, rnd());
    }
    return new Float32Array(out);
}
/** Baut den Globus. Wirft einen Fehler, wenn WebGL fehlt; dann zeigt die Seite die flache Karte. */
function createGlobe(canvas, opts) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl)
        throw new Error("WebGL fehlt");
    const ball = program(gl, BALL_VS, BALL_FS), dot = program(gl, DOT_VS, DOT_FS);
    const uni = (p, n) => gl.getUniformLocation(p, n);
    const uBall = { in: uni(ball, "u_in"), px: uni(ball, "u_px") };
    const uDot = { rot: uni(dot, "u_rot"), in: uni(dot, "u_in"), px: uni(dot, "u_px"), dpr: uni(dot, "u_dpr"), focus: uni(dot, "u_focus") };
    // Eine Schicht: Puffer (einmal gefüllt) und seine Felder [Name, Größe]; `use` schaltet Programm und Felder ein.
    const layer = (p, values, fields) => {
        const buf = gl.createBuffer(), stride = fields.reduce((n, f) => n + f[1], 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
        const at = fields.map(([name, size]) => ({ loc: gl.getAttribLocation(p, name), size }));
        const use = () => {
            gl.useProgram(p);
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            let off = 0;
            for (const f of at) {
                gl.enableVertexAttribArray(f.loc);
                gl.vertexAttribPointer(f.loc, f.size, gl.FLOAT, false, stride * 4, off * 4);
                off += f.size;
            }
        };
        const off = () => at.forEach((f) => gl.disableVertexAttribArray(f.loc));
        return { use, off, count: values.length / stride };
    };
    const ballLayer = layer(ball, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), [["a_q", 2]]);
    const dotLayer = layer(dot, dots(), [["a_pos", 4], ["a_from", 3], ["a_rnd", 1]]);
    gl.enable(gl.BLEND);
    const view = { ...exports.REST };
    let shown = opts.still ? 1 : 0; // Einblendung 0 bis 1
    let sway = !opts.still, phase = 0; // ruhiges Hin und Her
    let trip = null;
    let spot = null, glow = 0;
    let leanTo = [0, 0], lean = [0, 0];
    let on = false, raf = 0, last = 0, cap = 2, slow = 0;
    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, cap), px = Math.max(1, Math.round(canvas.clientWidth * dpr));
        if (canvas.width !== px) {
            canvas.width = px;
            canvas.height = px;
        }
        return { px, dpr };
    };
    const draw = () => {
        const { px, dpr } = resize();
        const v = { lat: view.lat + lean[1] * 5, lon: view.lon + lean[0] * 7 };
        const cl = Math.cos(v.lon * RAD), sl = Math.sin(v.lon * RAD), cp = Math.cos(v.lat * RAD), sp = Math.sin(v.lat * RAD);
        gl.viewport(0, 0, px, px);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        ballLayer.use();
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform1f(uBall.in, shown);
        gl.uniform1f(uBall.px, (px / 2) * exports.RADIUS);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, ballLayer.count);
        ballLayer.off();
        dotLayer.use();
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); // Licht addiert sich, ohne auszubrennen (die Blautöne bleiben)
        // Spalten der Drehung: gleiche Rechnung wie project()
        gl.uniformMatrix3fv(uDot.rot, false, [cl, -sp * sl, cp * sl, 0, cp, sp, -sl, -sp * cl, cp * cl]);
        gl.uniform1f(uDot.in, shown);
        gl.uniform1f(uDot.dpr, dpr);
        gl.uniform1f(uDot.px, Math.sqrt((4 * Math.PI) / data_globe_land_json_js_1.default.n) * (px / 2) * exports.RADIUS);
        const f = spot ?? { lat: 0, lon: 0 };
        gl.uniform4f(uDot.focus, Math.cos(f.lat * RAD) * Math.sin(f.lon * RAD), Math.sin(f.lat * RAD), Math.cos(f.lat * RAD) * Math.cos(f.lon * RAD), glow);
        gl.drawArrays(gl.POINTS, 0, dotLayer.count);
        dotLayer.off();
        opts.onFrame(v, shown);
    };
    const tick = (now) => {
        raf = 0;
        const gap = last ? now - last : 16, dt = Math.min(gap, 50);
        last = now;
        // Schafft das Gerät die Bilder nicht, sinkt die Auflösung.
        if (shown >= 1 && gap < 400) {
            slow = gap > 30 ? slow + 1 : Math.max(0, slow - 1);
            if (slow > 40 && cap > 1) {
                cap = Math.max(1, cap - 0.5);
                slow = 0;
            }
        }
        if (shown < 1)
            shown = Math.min(1, shown + dt / 1900);
        if (trip) {
            trip.t = Math.min(1, trip.t + dt / trip.ms);
            const k = ease(trip.t);
            view.lat = trip.from.lat + (trip.to.lat - trip.from.lat) * k;
            view.lon = trip.from.lon + (trip.to.lon - trip.from.lon) * k;
            if (trip.t >= 1)
                trip = null;
        }
        else if (sway) {
            phase += dt / 1000;
            view.lat += (exports.REST.lat - view.lat) * 0.02;
            view.lon = exports.REST.lon + SWAY * Math.sin((phase / SWAY_S) * 2 * Math.PI);
        }
        const target = spot ? 1 : 0;
        glow += (target - glow) * Math.min(1, dt / 160);
        lean = lean.map((x, i) => x + (leanTo[i] - x) * Math.min(1, dt / 260));
        draw();
        const busy = shown < 1 || trip || sway || Math.abs(target - glow) > 0.01 || lean.some((x, i) => Math.abs(x - leanTo[i]) > 0.002);
        if (on && busy)
            raf = requestAnimationFrame(tick);
        else
            last = 0;
    };
    const wake = () => {
        if (on && !raf)
            raf = requestAnimationFrame(tick);
    };
    const lost = (e) => { e.preventDefault(); destroy(); opts.onLost(); };
    const ro = new ResizeObserver(() => wake());
    canvas.addEventListener("webglcontextlost", lost);
    ro.observe(canvas);
    function destroy() {
        on = false;
        cancelAnimationFrame(raf);
        ro.disconnect();
        canvas.removeEventListener("webglcontextlost", lost);
    }
    return {
        fly(to, ms = 0) {
            sway = false;
            const lon = view.lon + ((((to.lon - view.lon) % 360) + 540) % 360) - 180; // kürzester Weg
            const goal = { lat: clampLat(to.lat), lon };
            if (ms <= 0 || opts.still) {
                trip = null;
                Object.assign(view, goal);
            }
            else
                trip = { from: { ...view }, to: goal, t: 0, ms };
            wake();
        },
        drag(dLon, dLat) { sway = false; trip = null; view.lon += dLon; view.lat = clampLat(view.lat + dLat); wake(); },
        lean(x, y) {
            if (opts.still)
                return;
            leanTo = [x, y];
            wake();
        },
        focus(at) {
            if (at)
                spot = at;
            else
                spot = null;
            wake();
        },
        idle(v) { sway = v && !opts.still; phase = 0; wake(); },
        visible(v) {
            on = v;
            if (v)
                wake();
            else {
                cancelAnimationFrame(raf);
                raf = 0;
                last = 0;
            }
        },
        destroy,
    };
}

};
__m["lib_i18n_ts.js"]=function(module,exports,require){"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fill = exports.isRtl = exports.nonDefaultLocales = exports.stripLocale = exports.localePath = exports.LANGUAGES = exports.DEFAULT_LOCALE = void 0;
exports.availableLocales = availableLocales;
exports.getDict = getDict;
const fs_js_1 = __importDefault(require("fs.js"));
const path_js_1 = __importDefault(require("path.js"));
const i18n_dictionaries_de_json_js_1 = __importDefault(require("i18n_dictionaries_de_json.js"));
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
Object.defineProperty(exports, "DEFAULT_LOCALE", { enumerable: true, get: function () { return i18n_config_ts_js_1.DEFAULT_LOCALE; } });
Object.defineProperty(exports, "LANGUAGES", { enumerable: true, get: function () { return i18n_config_ts_js_1.LANGUAGES; } });
var i18n_config_ts_js_2 = require("i18n_config_ts.js");
Object.defineProperty(exports, "localePath", { enumerable: true, get: function () { return i18n_config_ts_js_2.localePath; } });
Object.defineProperty(exports, "stripLocale", { enumerable: true, get: function () { return i18n_config_ts_js_2.stripLocale; } });
const DICT_DIR = path_js_1.default.join(process.cwd(), "src", "i18n", "dictionaries");
let cache = null;
/** German plus every language with a dictionary file. Order follows the language catalogue. */
function availableLocales() {
    if (!cache) {
        const files = new Set(fs_js_1.default.readdirSync(DICT_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, "")));
        cache = Object.keys(i18n_config_ts_js_1.LANGUAGES).filter((c) => c === i18n_config_ts_js_1.DEFAULT_LOCALE || files.has(c));
    }
    return cache;
}
const nonDefaultLocales = () => availableLocales().filter((c) => c !== i18n_config_ts_js_1.DEFAULT_LOCALE);
exports.nonDefaultLocales = nonDefaultLocales;
const isRtl = (lang) => Boolean(i18n_config_ts_js_1.LANGUAGES[lang]?.rtl);
exports.isRtl = isRtl;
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
function getDict(lang) {
    let d = dicts.get(lang);
    if (!d) {
        d = lang === i18n_config_ts_js_1.DEFAULT_LOCALE ? i18n_dictionaries_de_json_js_1.default : merge(i18n_dictionaries_de_json_js_1.default, JSON.parse(fs_js_1.default.readFileSync(path_js_1.default.join(DICT_DIR, `${lang}.json`), "utf8")));
        dicts.set(lang, d);
    }
    return d;
}
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
exports.fill = fill;

};
__m["lib_site_ts.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_LOCALE = exports.NAV_PATHS = exports.BOOKING = exports.LINKEDIN = exports.GITHUB = exports.EMAIL = exports.SITE_DESCRIPTION = exports.SITE_NAME = exports.SITE_URL = void 0;
exports.abs = abs;
exports.privateAppOrigin = privateAppOrigin;
exports.translateEndpoint = translateEndpoint;
const i18n_config_ts_js_1 = require("i18n_config_ts.js");
Object.defineProperty(exports, "DEFAULT_LOCALE", { enumerable: true, get: function () { return i18n_config_ts_js_1.DEFAULT_LOCALE; } });
exports.SITE_URL = "https://jonasjuchelka.github.io/";
exports.SITE_NAME = "Jonas Juchelka";
// German source text, kept for the feed and root metadata. Other languages use meta.description from their dictionary.
exports.SITE_DESCRIPTION = "Jonas Juchelka baut Startups und studiert an der TU München, derzeit an der UC Berkeley. Projekte, Lebenslauf und Gedanken.";
exports.EMAIL = "jonas.juchelka@gmail.com";
exports.GITHUB = "https://github.com/jonasjuchelka";
exports.LINKEDIN = "https://www.linkedin.com/in/jonasjuchelka/";
exports.BOOKING = "https://app.reclaim.ai/m/jonasjuchelka/callwithjj";
function abs(path) {
    return new URL(path.replace(/^\//, ""), exports.SITE_URL).toString();
}
/** Only an https origin is accepted. Anything else means "not configured". */
function privateAppOrigin() {
    const raw = process.env.NEXT_PUBLIC_PRIVATE_APP_ORIGIN?.trim();
    if (!raw)
        return null;
    try {
        const u = new URL(raw);
        if (u.protocol !== "https:" || u.username || u.password)
            return null;
        return u.origin;
    }
    catch {
        return null;
    }
}
/** Optional HTTPS endpoint of the live-translation proxy. Unset means the live option is hidden. */
function translateEndpoint() {
    const raw = process.env.NEXT_PUBLIC_TRANSLATE_ENDPOINT?.trim();
    if (!raw)
        return null;
    try {
        const u = new URL(raw);
        return u.protocol === "https:" && !u.username && !u.password ? u.toString() : null;
    }
    catch {
        return null;
    }
}
exports.NAV_PATHS = [
    { href: "/", key: "home" },
    { href: "/projects/", key: "projects" },
    { href: "/blog/", key: "blog" },
    { href: "/kontakt/", key: "contact" },
    { href: "/login/", key: "private" },
];

};
__m["link.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = L;
const jsx_runtime_1 = require("jsx.js");
function L({ prefetch, href, ...p }) { return (0, jsx_runtime_1.jsx)("a", { href: href === "/" ? "./" : href, ...p }); }

};
__m["nav.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSearchParams = exports.useRouter = exports.usePathname = void 0;
const usePathname = () => "/";
exports.usePathname = usePathname;
const useRouter = () => ({ push() { } });
exports.useRouter = useRouter;
const useSearchParams = () => new URLSearchParams();
exports.useSearchParams = useSearchParams;

};
__m["path.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.basename = exports.resolve = exports.join = void 0;
const o = { join: (...a) => a.join("/").replace(/\/+/g, "/"), resolve: (...a) => a.join("/").replace(/\/+/g, "/"), basename: (p, e = "") => p.split("/").pop().replace(e, "") };
exports.default = o;
exports.join = o.join, exports.resolve = o.resolve, exports.basename = o.basename;

};
__m["views_home_tsx.js"]=function(module,exports,require){"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeMeta = homeMeta;
exports.HomeView = HomeView;
const jsx_runtime_1 = require("jsx.js");
const link_js_1 = __importDefault(require("link.js"));
const components_Schriftzug_tsx_js_1 = require("components_Schriftzug_tsx.js");
const components_cv_MapSection_tsx_js_1 = require("components_cv_MapSection_tsx.js");
const components_cv_HomeProjects_tsx_js_1 = require("components_cv_HomeProjects_tsx.js");
const content_js_1 = require("content.js");
const lib_cv_ts_js_1 = require("lib_cv_ts.js");
const lib_site_ts_js_1 = require("lib_site_ts.js");
const lib_i18n_ts_js_1 = require("lib_i18n_ts.js");
const data_world_json_js_1 = __importDefault(require("data_world_json.js"));
function homeMeta(lang) {
    const t = (0, lib_i18n_ts_js_1.getDict)(lang);
    const languages = Object.fromEntries((0, lib_i18n_ts_js_1.availableLocales)().map((c) => [c, (0, lib_site_ts_js_1.abs)((0, lib_i18n_ts_js_1.localePath)(c, "/"))]));
    languages["x-default"] = (0, lib_site_ts_js_1.abs)("/");
    return {
        title: { absolute: lib_site_ts_js_1.SITE_NAME },
        description: t.meta.description,
        alternates: { canonical: (0, lib_site_ts_js_1.abs)((0, lib_i18n_ts_js_1.localePath)(lang, "/")), languages },
        openGraph: { title: lib_site_ts_js_1.SITE_NAME, description: t.meta.description, url: (0, lib_site_ts_js_1.abs)((0, lib_i18n_ts_js_1.localePath)(lang, "/")), siteName: lib_site_ts_js_1.SITE_NAME, locale: lib_i18n_ts_js_1.LANGUAGES[lang]?.og ?? "de_DE", type: "website" },
    };
}
// Startseite: nur Foto und Schriftzug, darunter (nach der Leiste) die Aussage und zwei Buttons, dann die aktuellen
// Projekte (kompakt), die letzten Stationen, Globus und Blog. Ganz unten führt „Als Nächstes“ weiter zu den Projekten.
// Die Leiste sitzt hier unter dem Bild: das Bild liegt absolut oben, die Leiste bekommt per CSS (body:has(.home-hero)) Abstand.
function HomeView({ lang }) {
    const d = (0, lib_i18n_ts_js_1.getDict)(lang);
    const t = d.home;
    const cv = (0, lib_cv_ts_js_1.getCv)(lang);
    const posts = (0, content_js_1.getPosts)(lang).slice(0, 3);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("section", { className: "home-hero", "data-hero": true, "aria-label": lib_site_ts_js_1.SITE_NAME, children: [(0, jsx_runtime_1.jsxs)("picture", { className: "home-hero__bg", children: [(0, jsx_runtime_1.jsx)("source", { media: "(max-width: 600px) and (max-aspect-ratio: 4/5)", srcSet: "./media/fotos/jonas-phone.jpg" }), (0, jsx_runtime_1.jsx)("img", { src: "./media/fotos/jonas-breit.jpg", alt: t.photoAlt, fetchPriority: "high" })] }), (0, jsx_runtime_1.jsx)("div", { className: "home-hero__shade", "aria-hidden": "true" }), (0, jsx_runtime_1.jsx)("div", { className: "wrap home-hero__in", children: (0, jsx_runtime_1.jsx)(components_Schriftzug_tsx_js_1.Schriftzug, { className: "home-hero__sz" }) })] }), (0, jsx_runtime_1.jsxs)("section", { className: "wrap home-say", "aria-labelledby": "say-h", children: [(0, jsx_runtime_1.jsxs)("h1", { id: "say-h", lang: "en", children: [(0, jsx_runtime_1.jsx)("span", { children: t.headline1 }), " ", (0, jsx_runtime_1.jsxs)("span", { children: [t.headline2, " ", (0, jsx_runtime_1.jsx)("span", { className: "mark", children: t.headline2Mark }), t.headline2End] })] }), (0, jsx_runtime_1.jsxs)("p", { className: "actions", children: [(0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/projects/"), className: "btn btn--primary", "data-testid": "link-hero-cv", children: t.ctaCv }), (0, jsx_runtime_1.jsx)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/kontakt/"), className: "btn", "data-testid": "link-hero-contact", children: t.ctaContact })] })] }), (0, jsx_runtime_1.jsx)(components_cv_HomeProjects_tsx_js_1.HomeProjects, { entries: cv.entries, places: (0, lib_cv_ts_js_1.mapPlaces)(cv), t: d.projects, lang: lang, labels: { eyebrow: t.projectsEyebrow, title: d.nav.projects, path: t.projectsPath, all: t.allProjects } }), (0, jsx_runtime_1.jsx)(components_cv_MapSection_tsx_js_1.MapSection, { entries: cv.entries, places: (0, lib_cv_ts_js_1.mapPlaces)(cv), t: d.projects, lang: lang, world: data_world_json_js_1.default, title: t.mapTitle, aria: t.mapAria }), posts.length ? ((0, jsx_runtime_1.jsxs)("section", { className: "wrap cv-sec", "aria-labelledby": "blog-h", children: [(0, jsx_runtime_1.jsx)("h2", { id: "blog-h", className: "cv-h2", children: t.blogTitle }), (0, jsx_runtime_1.jsx)("ul", { className: "home-posts", children: posts.map((p) => ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, `/blog/${p.slug}/`), className: "home-post", children: [(0, jsx_runtime_1.jsx)("span", { className: "cv-label", children: (0, jsx_runtime_1.jsx)("time", { dateTime: p.date.toISOString(), children: (0, content_js_1.formatDate)(p.date, lang) }) }), (0, jsx_runtime_1.jsx)("span", { className: "home-post__t", children: p.title }), (0, jsx_runtime_1.jsx)("span", { className: "home-post__s", children: p.summary })] }) }, p.slug))) }), (0, jsx_runtime_1.jsx)("p", { className: "more", children: (0, jsx_runtime_1.jsxs)(link_js_1.default, { href: (0, lib_i18n_ts_js_1.localePath)(lang, "/blog/"), children: [t.allPosts, " \u2192"] }) })] })) : null] }));
}

};
__m["compat.js"]=function(module,exports,require){"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.version = exports.useSyncExternalStore = exports.useInsertionEffect = exports.use = exports.flushSync = exports.default = exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = exports.Suspense = exports.PureComponent = exports.Children = exports.createRef = exports.createElement = exports.createContext = exports.StrictMode = exports.Fragment = exports.Component = void 0;
exports.cloneElement = dn;
exports.createFactory = cn;
exports.createPortal = U;
exports.findDOMNode = mn;
exports.forwardRef = k;
exports.hydrate = G;
exports.isElement = sn;
exports.isValidElement = sn;
exports.isFragment = vn;
exports.isMemo = hn;
exports.lazy = ln;
exports.memo = A;
exports.render = q;
exports.startTransition = M;
exports.unmountComponentAtNode = pn;
exports.unstable_batchedUpdates = bn;
exports.useDeferredValue = D;
exports.useEffectEvent = N;
exports.useTransition = F;
const preact_1 = require("preact.js");
var preact_2 = require("preact.js");
Object.defineProperty(exports, "Component", { enumerable: true, get: function () { return preact_2.Component; } });
Object.defineProperty(exports, "Fragment", { enumerable: true, get: function () { return preact_2.Fragment; } });
Object.defineProperty(exports, "StrictMode", { enumerable: true, get: function () { return preact_2.Fragment; } });
Object.defineProperty(exports, "createContext", { enumerable: true, get: function () { return preact_2.createContext; } });
Object.defineProperty(exports, "createElement", { enumerable: true, get: function () { return preact_2.createElement; } });
Object.defineProperty(exports, "createRef", { enumerable: true, get: function () { return preact_2.createRef; } });
const hooks_1 = require("hooks.js");
__exportStar(require("hooks.js"), exports);
var S = function (t, e, r) { return null == t ? null : (0, preact_1.toChildArray)((0, preact_1.toChildArray)(t).map(e.bind(r))); }, C = { map: S, forEach: S, count: function (t) { return t ? (0, preact_1.toChildArray)(t).length : 0; }, only: function (t) { var e = (0, preact_1.toChildArray)(t); if (1 != e.length)
        throw "Children.only"; return e[0]; }, toArray: preact_1.toChildArray }, w = Object.assign;
exports.Children = C;
function R(n, t) { for (var e in n)
    if ("__source" != e && n[e] !== t[e])
        return !0; for (var r in t)
    if ("__source" != r && !(r in n))
        return !0; return !1; }
var x = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function O() { function n(n, t) { this.props = n, this.context = t; } return (n.prototype = new preact_1.Component).isPureReactComponent = !0, n.prototype.shouldComponentUpdate = function (n, t) { return R(this.props, n) || R(this.state, t); }, n; }
var I = /* @__PURE__ */ O(), j = Symbol.for("react.forward_ref");
exports.PureComponent = I;
function k(n) { function t(t) { var e = w({}, t); return delete e.ref, n(e, t.ref || null); } return t.$$typeof = j, t.render = n, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (n.displayName || n.name) + ")", t; }
function M(n) { n(); }
function D(n) { return n; }
function F() { return [!1, M]; }
var L = hooks_1.useLayoutEffect;
exports.useInsertionEffect = L;
function N(n) { var t = (0, hooks_1.useRef)(n); return t.current = n, function () { return t.current.apply(void 0, arguments); }; }
function A(n, t) { function r(n) { var e = this.props.ref; return e != n.ref && e && ("function" == typeof e ? e(null) : e.current = null), t ? !t(this.props, n) || e != n.ref : R(this.props, n); } function u(t) { return this.shouldComponentUpdate = r, (0, preact_1.createElement)(n, t); } return u.displayName = "Memo(" + (n.displayName || n.name) + ")", u.prototype.isReactComponent = !0, u.type = n, u; }
function U(n, t) { var e = (0, preact_1.createPortal)(n, t); return e.containerInfo = t, e; }
var V, T, W, P = Symbol.for("react.element"), $ = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, z = /[A-Z0-9]/g, H = typeof document < "u", Z = /* @__PURE__ */ X(function (n, t, e) { var r = preact_1.options.__s || T ? (e || t)() : t(), i = (0, hooks_1.useState)({ t: { __: r, u: t } }), o = i[0].t, f = i[1]; return (0, hooks_1.useLayoutEffect)(function () { o.__ = r, o.u = t, B(o) && f({ t: o }); }, [n, r, t]), (0, hooks_1.useEffect)(function () { return B(o) && f({ t: o }), n(function () { B(o) && f({ t: o }); }); }, [n]), r; });
exports.useSyncExternalStore = Z;
function B(n) { try {
    return !Object.is(n.__, n.u());
}
catch (n) {
    return !0;
} }
var Y = function (n) { return /fil|che|rad/.test(n); };
function q(n, t, e) { return null == t.__k && (t.textContent = ""), (0, preact_1.render)(n, t), "function" == typeof e && e(), n ? n.__c : null; }
function G(n, t, e) { return (0, preact_1.hydrate)(n, t), "function" == typeof e && e(), n ? n.__c : null; }
preact_1.Component.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function (n) { Object.defineProperty(preact_1.Component.prototype, n, { configurable: !0, get: function () { return this["UNSAFE_" + n]; }, set: function (t) { Object.defineProperty(this, n, { configurable: !0, writable: !0, value: t }); } }); });
var J = preact_1.options.event;
preact_1.options.event = function (n) { return J && (n = J(n)), n.persist = function () { }, n.isPropagationStopped = function () { return this.cancelBubble; }, n.isDefaultPrevented = function () { return this.defaultPrevented; }, n.nativeEvent = n; };
var K = { configurable: !0, get: function () { return this.class; } }, Q = preact_1.options.vnode;
function X(n) { if (!W) {
    W = !0;
    var t = preact_1.options.__r;
    preact_1.options.__r = function (n) { t && t(n), 32 & n.__u && (T = n), V = n.__c; };
    var e = preact_1.options.diffed;
    preact_1.options.diffed = function (n) { e && e(n), V = null, T == n && (T = null); };
} return n; }
preact_1.options.vnode = function (t) { if ("string" == typeof t.type)
    !function (t) { var e = t.props, r = t.type, u = {}, i = -1 == r.indexOf("-"); for (var o in e) {
        var f = e[o];
        if (!("value" == o && "defaultValue" in e && null == f || H && "children" == o && "noscript" == r || "class" == o || "className" == o)) {
            if ("style" == o && f && f.constructor == Object) {
                var l = void 0;
                for (var a in f)
                    "number" != typeof f[a] || x.test(a) || (l || (l = f = w({}, f)), f[a] += "px");
            }
            else if ("defaultValue" == o && "value" in e && null == e.value)
                o = "value";
            else if ("download" == o && !0 === f)
                f = "";
            else if ("translate" == o && "no" === f)
                f = !1;
            else if ("o" == o[0] && "n" == o[1]) {
                var c = o.toLowerCase();
                "ondoubleclick" == c ? o = "ondblclick" : "onchange" != c || "input" != r && "textarea" != r || Y(e.type) ? "onfocus" == c ? o = "onfocusin" : "onblur" == c && (o = "onfocusout") : c = o = "oninput", "oninput" == c && u[o = c] && (o = "oninputCapture");
            }
            else
                i && "children" != o && $.test(o) ? o = o.replace(z, "-$&").toLowerCase() : null === f && (f = void 0);
            u[o] = f;
        }
    } "select" == r && function (t, e) { var r = null != e.defaultValue ? e.defaultValue : e.multiple && Array.isArray(e.value) ? e.value : null; null != r && (e.value = (0, preact_1.toChildArray)(t.children).forEach(function (n) { n.props.selected = e.multiple ? -1 != r.indexOf(n.props.value) : r == n.props.value; })); }(e, u), e.class && !e.className ? (u.class = e.class, Object.defineProperty(u, "className", K)) : e.className && (u.class = u.className = e.className), t.props = u; }(t);
else if ("function" == typeof t.type && ("ref" in t.props && "prototype" in t.type && t.type.prototype.render && (t.ref = t.props.ref, delete t.props.ref), t.type.defaultProps)) {
    var e = w({}, t.props);
    for (var r in t.type.defaultProps)
        void 0 === e[r] && (e[r] = t.type.defaultProps[r]);
    t.props = e;
} t.ref && !("ref" in t.props) && Object.defineProperty(t.props, "ref", { value: t.ref, configurable: !0, writable: !0 }), t.$$typeof = P, Q && Q(t); };
var nn = /* @__PURE__ */ X(function (n) { if (n.then) {
    if ("fulfilled" == n.status)
        return n.value;
    if ("rejected" == n.status)
        throw n.reason;
    throw n.status || (n.status = "pending", n.then(function (t) { n.status = "fulfilled", n.value = t; }, function (t) { n.status = "rejected", n.reason = t; })), n;
} var t = n.__c, e = V.__n[t]; return e ? (V[t] || (V[t] = !0, e.sub(V)), e.props.value) : n.__; }), tn = { ReactCurrentDispatcher: { current: { readContext: nn, useCallback: hooks_1.useCallback, useContext: hooks_1.useContext, useDebugValue: hooks_1.useDebugValue, useDeferredValue: D, useEffect: hooks_1.useEffect, useId: hooks_1.useId, useImperativeHandle: hooks_1.useImperativeHandle, useInsertionEffect: L, useLayoutEffect: hooks_1.useLayoutEffect, useMemo: hooks_1.useMemo, useReducer: hooks_1.useReducer, useRef: hooks_1.useRef, useState: hooks_1.useState, useSyncExternalStore: Z, useTransition: F } } }, en = Symbol.for("pv");
exports.use = nn;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tn;
function rn(n, t, e) { if (n) {
    var r = n.__c && n.__c.__H;
    r && (r.__.forEach(function (n) { null != n.__P && ("function" == typeof n.__c && n.__c(), n.__c = n.__H = void 0); }), r.__h = n.__c.__h = []), "string" == typeof n.type && (n.__u |= 8), null != (n = w({ constructor: en }, n)).__c && (n.__c.__P == e && (n.__c.__P = t), n.__c.__g |= 4, n.__c = n.ref = null), n.__k = n.__k && n.__k.map(function (n) { return rn(n, t, e); });
} return n; }
function un(n, t, e) { return n && e && (n.__v = null, n.__k = n.__k && n.__k.map(function (n) { return un(n, t, e); }), n.__c && n.__c.__P == t && (n.__e && e.appendChild(n.__e), n.__c.__g |= 4, n.__c.__P = e)), n; }
function on() { function n() { this.__u = 0, this.i = null, this.__b = null; } return function () { var n = preact_1.options.__e; preact_1.options.__e = function (t, e, r, u) { if (t && t.then)
    for (var i, o = e; o = o.__;)
        if ((i = o.__c) && i.__c)
            return r && !r.__c && (e.__c.__H = void 0), i.__c(t, e); n(t, e, r, u); }; var t = preact_1.options.unmount; preact_1.options.unmount = function (n) { var e = n.__c; e && e.__R && e.__R(), t && t(n); }; }(), (n.prototype = new preact_1.Component).__c = function (n, t) { var e = this, r = t.__c; null == this.i && (this.i = []), this.i.push(r); var u = !1, i = function () { !u && e.__P && (u = !0, r.__R = null, f()); }; r.__R = i; var o = r.__P; r.__P = null; var f = function () { if (!--e.__u) {
    if (e.state.__a) {
        var n = e.state.__a;
        e.__v.__k[0] = un(n, n.__c.__P, n.__c.__O);
    }
    var t;
    for (e.setState({ __a: e.__b = null }); t = e.i.pop();)
        t.__n && (t.__P = o, t.forceUpdate());
} }; this.__u++ || 32 & t.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), n.then(i, i); }, n.prototype.componentWillUnmount = function () { this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a); }, n.prototype.render = function (n, t) { if (this.__m || (this.__m = [(0, hooks_1.useId)(), 0]), this.__b) {
    if (this.__v.__k) {
        var r = document.createElement("div"), u = this.__v.__k[0].__c;
        this.__v.__k[0] = rn(this.__b, r, u.__O = u.__P);
    }
    this.__b = null;
} return [(0, preact_1.createElement)(preact_1.Fragment, null, t.__a ? null : n.children), t.__a && (0, preact_1.createElement)(preact_1.Fragment, null, n.fallback)]; }, n; }
var fn = /* @__PURE__ */ on();
exports.Suspense = fn;
function ln(n) { var t, r, u, i = null; function o(o) { if (t || (t = n()).then(function (n) { n && (i = n.default || n), u = !0; }, function (n) { r = n, u = !0; }), r)
    throw r; if (!u)
    throw t; return i ? (0, preact_1.createElement)(i, o) : null; } return o.displayName = "Lazy", o; }
var an = "19.0.0";
exports.version = an;
function cn(n) { return preact_1.createElement.bind(null, n); }
function sn(n) { return !!n && n.$$typeof === P; }
function vn(n) { return sn(n) && n.type == preact_1.Fragment; }
function hn(n) { return !!n && "string" == typeof n.displayName && 0 == n.displayName.indexOf("Memo("); }
function dn(n) { return sn(n) ? preact_1.cloneElement.apply(null, arguments) : n; }
function pn(n) { return !!n.__k && ((0, preact_1.render)(null, n), !0); }
function mn(n) { return n && (n.__v && n.__v.__e || 1 == n.nodeType && n) || null; }
var yn = function (n, t) { var e, r = preact_1.options.debounceRendering, i = preact_1.options.__k; preact_1.options.debounceRendering = function (n) { e = n; }; try {
    var o = n(t);
    return preact_1.options.__k = void 0, e && e(), o;
}
finally {
    preact_1.options.debounceRendering = r, preact_1.options.__k = i;
} };
exports.flushSync = yn;
function bn(n, t) { return n(t); }
var _n = { useState: hooks_1.useState, useId: hooks_1.useId, useReducer: hooks_1.useReducer, useEffect: hooks_1.useEffect, useLayoutEffect: hooks_1.useLayoutEffect, useInsertionEffect: L, useTransition: F, useDeferredValue: D, useSyncExternalStore: Z, useEffectEvent: N, startTransition: M, useRef: hooks_1.useRef, useImperativeHandle: hooks_1.useImperativeHandle, useMemo: hooks_1.useMemo, useCallback: hooks_1.useCallback, useContext: hooks_1.useContext, use: nn, useDebugValue: hooks_1.useDebugValue, version: "19.0.0", Children: C, render: q, hydrate: G, unmountComponentAtNode: pn, createPortal: U, createElement: preact_1.createElement, createContext: preact_1.createContext, createFactory: cn, cloneElement: dn, createRef: preact_1.createRef, Fragment: preact_1.Fragment, isValidElement: sn, isElement: sn, isFragment: vn, isMemo: hn, findDOMNode: mn, Component: preact_1.Component, PureComponent: I, memo: A, forwardRef: k, flushSync: yn, unstable_batchedUpdates: bn, StrictMode: preact_1.Fragment, Suspense: fn, lazy: ln, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: tn };
exports.default = _n;


};
__m["hooks.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useCallback = F;
exports.useContext = T;
exports.useDebugValue = q;
exports.useEffect = y;
exports.useErrorBoundary = b;
exports.useId = j;
exports.useImperativeHandle = w;
exports.useLayoutEffect = d;
exports.useMemo = A;
exports.useReducer = p;
exports.useRef = _;
exports.useState = s;
const preact_1 = require("preact.js");
var t, r, u, o = Object.is, i = 0, f = [], c = [], e = preact_1.options, a = e.__r, v = e.diffed, l = e.__c, h = e.unmount;
function m(n) { var u = t++; e.__h && e.__h(r, u, i || n), i = 0; var o = r.__H || (r.__H = { __: [], __h: [] }); return o.__[u] || (o.__[u] = {}); }
function s(n) { return i = 1, p(D, n); }
function p(n, t, u) { var i, f = m(2); return f.t = n, f.__c || (f.__ = [u ? u(t) : D(void 0, t), function (n) { var t = (f.__N || f.__)[0], r = f.t(t, n); o(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({})); }], f.__c = r, r.__f || (r.__f = !0, r.shouldComponentUpdate = (i = r.shouldComponentUpdate, function (n, t, r) { var u = this.__H; if (!u)
    return !0; var f = !1, c = this.props != n; if (u.__.some(function (n) { n.__N && (f = !0, o(n.__[0], n.__N[0]) || (c = !0)); }), i) {
    var e = i.call(this, n, t, r);
    return f ? e || c : e;
} return !f || c; }))), f.__; }
function y(n, t) { var u = m(3); !e.__s && C(u.__H, t) && (u.__P = !0, u.__ = n, u.u = t, r.__H.__h.push(u)); }
function d(n, t) { var u = m(4); !e.__s && C(u.__H, t) && (u.__P = !1, u.__ = n, u.u = t, r.__h.push(u)); }
function _(n) { return i = 5, A(function () { return { current: n }; }, []); }
function w(n, t, r) { i = 6, d(function () { if ("function" == typeof n) {
    var r = n(t());
    return function () { n(null), "function" == typeof r && r(); };
} if (n)
    return n.current = t(), function () { return n.current = null; }; }, null == r ? r : r.concat(n)); }
function A(n, t) { var r = m(7); return C(r.__H, t) && (r.__ = n(), r.__H = t), r.__; }
function F(n, t) { return i = 8, A(function () { return n; }, t); }
function T(n) { var t = r.context[n.__c], u = m(9); return u.c = n, t ? (null == u.__ && (u.__ = !0, t.sub(r)), t.props.value) : n.__; }
function q(n, t) { e.useDebugValue && e.useDebugValue(t ? t(n) : n); }
function b(n) { var t = m(10), u = s(); return t.__ = n, r.componentDidCatch || (r.componentDidCatch = function (n, r) { t.__ && t.__(n, r), u[1](n); }), [u[0], function () { return u[1](); }]; }
function j() { for (var n = m(11), t = r.__v; !n.__;) {
    var u = t.__c || t, o = u.__m || !t.__ && (u.__m = ["P0", 0]);
    o && (n.__ = o[0] + "-" + o[1]++), t = t.__;
} return n.__; }
function x(n) { for (var t, r = [], u = function () { try {
    z(t);
}
catch (u) {
    n ? e.__e(u, { __: (t = t.__P) && t.__v }) : (t.__c = function () { throw u; }, r.push(t));
} }; t = c.shift();)
    u(); c = r; }
function O() { var n; do {
    for (x(1); n = f.shift();) {
        var t = n.__H;
        if (n.__P && t)
            try {
                t.__h.some(z), t.__h.some(B), t.__h = [];
            }
            catch (r) {
                t.__h = [], e.__e(r, n.__v);
            }
    }
} while (c.length); }
e.__k = x, e.__r = function (n) { a && a(n); var u = n.__c, o = u.__H; o && (r == u ? u.__h = [] : (o.__h.some(z), o.__h.some(B)), o.__h = [], o.__.some(function (n) { n.__N && (n.__ = n.__N), n.u = n.__N = void 0; })), r = u, t = 0; }, e.diffed = function (n) { v && v(n); var t = n.__c; t && t.__H && (t.__H.__h.length && k(f.push(t)), t.__H.__.some(function (n) { n.u && (n.__H = n.u); })), r = null; }, e.__c = function (n, t) { t.some(function (n) { try {
    n.__h.some(z), n.__h = n.__h.filter(function (n) { return !n.__ || B(n); });
}
catch (t) {
    n.__h = [function () { throw t; }];
} }), l && l(n, t); }, e.unmount = function (n) { h && h(n); var t, r, u = n.__c; u && u.__H && (u.__H.__.some(function (u) { try {
    if (u.__P && u.__c) {
        if (void 0 === r) {
            for (r = n.__; r && (!r.__c || !r.__c.__P);)
                r = r.__;
            r = r && r.__c;
        }
        u.__P = r, k(c.push(u));
    }
    else
        z(u);
}
catch (n) {
    t = n;
} }), u.__H = void 0, t && e.__e(t, u.__v)); };
var P = "function" == typeof requestAnimationFrame;
function g(n) { var t = function () { clearTimeout(r), P && cancelAnimationFrame(u), setTimeout(n); }, r = setTimeout(t, 35), u = P && requestAnimationFrame(t); }
function k(n) { 1 != n && u == e.requestAnimationFrame || ((u = e.requestAnimationFrame) || g)(O); }
function z(n) { var t = n.__c; "function" == typeof t && (n.__c = void 0, t()); }
function B(n) { n.__c = n.__(); }
function C(n, t) { return !n || n.length != t.length || t.some(function (t, r) { return !o(t, n[r]); }); }
function D(n, t) { return "function" == typeof t ? t(n) : t; }


};
__m["jsx.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Fragment = void 0;
exports.jsx = a;
exports.jsxDEV = a;
exports.jsxs = a;
exports.jsxAttr = p;
exports.jsxEscape = s;
exports.jsxTemplate = i;
const preact_1 = require("preact.js");
var preact_2 = require("preact.js");
Object.defineProperty(exports, "Fragment", { enumerable: true, get: function () { return preact_2.Fragment; } });
var e = /["&<]/;
function n(r) { if (!r.length || !e.test(r))
    return r; for (var t = 0, n = 0, f = "", o = ""; n < r.length; n++) {
    switch (r.charCodeAt(n)) {
        case 34:
            o = "&quot;";
            break;
        case 38:
            o = "&amp;";
            break;
        case 60:
            o = "&lt;";
            break;
        default: continue;
    }
    n != t && (f += r.slice(t, n)), f += o, t = n + 1;
} return n != t && (f += r.slice(t, n)), f; }
var f = Symbol.for("pv"), o = 0, u = Array.isArray;
function a(t, e, n, u, a, i) { e || (e = {}); var c, l, p = e; if ("ref" in p && "function" != typeof t)
    for (l in p = {}, e)
        "ref" == l ? c = e[l] : p[l] = e[l]; var s = { type: t, props: p, key: n, ref: c, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f, __v: --o, __i: -1, __u: 0 }; return (a || i) && (s.__source = a, s.__self = i), preact_1.options.vnode && preact_1.options.vnode(s), s; }
function i(r) { var e = a(preact_1.Fragment, { tpl: r, exprs: [].slice.call(arguments, 1) }); return e.key = e.__v, e; }
var c = {}, l = /[A-Z]/g;
function p(t, e) { if (preact_1.options.attr) {
    var f = preact_1.options.attr(t, e);
    if ("string" == typeof f)
        return f;
} if (e = function (r) { return null != r && "object" == typeof r && "function" == typeof r.valueOf ? r.valueOf() : r; }(e), "ref" == t || "key" == t)
    return ""; if ("style" == t && "object" == typeof e) {
    var o = "";
    for (var u in e) {
        var a = e[u];
        null != a && "" !== a && (o = o + ("-" == u[0] ? u : c[u] || (c[u] = u.replace(l, "-$&").toLowerCase())) + ":" + a + ";");
    }
    return t + '="' + n(o) + '"';
} return null == e || !1 === e || "function" == typeof e || "object" == typeof e ? "" : !0 === e ? t : t + '="' + n("" + e) + '"'; }
function s(r) { if (null == r || "boolean" == typeof r || "function" == typeof r)
    return null; if ("object" == typeof r) {
    if (r.constructor === f)
        return r;
    if (u(r)) {
        for (var t = 0; t < r.length; t++)
            r[t] = s(r[t]);
        return r;
    }
} return n("" + r); }


};
__m["preact.js"]=function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.options = exports.isValidElement = void 0;
exports.Component = x;
exports.Fragment = $;
exports.cloneElement = b;
exports.createContext = Q;
exports.createElement = k;
exports.h = k;
exports.createPortal = U;
exports.createRef = M;
exports.hydrate = K;
exports.render = J;
exports.toChildArray = q;
var n, t, r, i, f, u, o, e, l, c, a, s, h = Symbol.for("pv"), p = {}, y = [], v = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y.slice, _ = Object.assign;
function g(n) { n && n.parentNode && n.remove(); }
function k(n, t, r) { var i, f, u, o = {}, e = arguments.length; for (u in t)
    "key" == u ? i = t[u] : "ref" == u && "function" != typeof n ? f = t[u] : o[u] = t[u]; return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n, o, i, f, null); }
function b(n, t, r) { var i, f, u, o = _({}, n.props), e = arguments.length; for (u in t)
    "key" == u ? i = t[u] : "ref" == u && "function" != typeof n.type ? f = t[u] : o[u] = t[u]; return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n.type, o, void 0 !== i ? i : n.key, void 0 !== f ? f : n.ref, null); }
function m(r, i, f, u, o) { var e = { type: r, props: i, key: f, ref: u, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o || ++t, __i: -1, __u: 0 }; return !o && n.vnode && n.vnode(e), e; }
function M() { return { current: null }; }
function $(n) { return n.children; }
function x(n, t) { this.props = n, this.context = t, this.__g = 0; }
function S(n, t) { if (null != t) {
    for (var r; t < n.__k.length; t++)
        if ((r = n.__k[t]) && r.__e)
            return r.__e;
    if ("function" != typeof n.type || n.props.__P)
        return null;
} return n.__ && S(n.__, n.__i + 1); }
function C(t) { (8 & t.__g || (t.__g |= 8, i.push(t), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j); }
function j() { try {
    for (var t, r, e, l, c, a, s, p = 1; i.length;)
        if (n.__k && n.__k(), i.length > p && i.sort(o), t = i.shift(), p = i.length, t && 8 & t.__g && (c = t.__P) && (l = (r = t.__v).__e, a = [], s = [], (e = _({ constructor: h }, r)).__v = r.__v + 1, n.vnode && n.vnode(e), N(c, e, r, t.__n, c.namespaceURI, 32 & r.__u ? [l] : null, a, l || S(r), 32 & r.__u, s), e.__v = r.__v, e.__.__k[e.__i] = e, B(a, e, s), r.__ = r.__e = null, e.__e != l))
            for (; (e = e.__) && e.__c && !e.props.__P;)
                e.__e = null, e.__k.some(function (n) { return n && (e.__e = n.__e); });
}
finally {
    (u = i.length) && (f || queueMicrotask)(j);
} }
function L(n, t, r, i, f, u, o, e, l, c, a) { var s, h, v, d, _, g, k, b = i.__k || y; for (w(t) || (t = [t]), l = H(r, t, b, l, g = t.length), s = 0; s < g; s++)
    null != (v = r.__k[s]) && (h = ~v.__i && b[v.__i] || p, v.__i = s, k = N(n, v, h, f, u, o, e, l, c, a), d = v.__e, (h.ref != v.ref || 8 & h.__u) && (h.ref && E(h.ref, null, v, h), v.ref && a.push(v.ref, v.__c || d, v)), _ = _ || d, !(4 & v.__u) || v.__v && l && l == h.__e && "function" == typeof v.type ? "function" == typeof v.type && void 0 !== k ? l = k : d && (l = d.nextSibling) : l = I(v, l, n, !h.__v), h.__ && (h.__ = h.__e = null), v.__u &= -21); return r.__e = _, l; }
function H(n, t, r, i, f) { var u, o, e, l, c, a, s, p, y, v = r.length, d = v, _ = 0, g = 0, k = n.__k = Array(f); for (u = 0; u < f; u++)
    null != (o = t[u]) && "boolean" != typeof o && "function" != typeof o ? ("object" != typeof o || o.constructor === String ? o = k[u] = m(null, o) : w(o) ? o = k[u] = m($, { children: o }) : o.constructor === h && o.__b ? o = k[u] = m(o.type, o.props, o.key, o.ref, o.__v) : k[u] = o, l = u + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = A(o, r, l, d)) && (d--, (e = r[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 16, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = 1)) : (~c || (f > v ? _-- : f < v && _++), "function" != typeof o.type && (o.__u |= 4))) : k[u] = null; if (g) {
    for (a = [], s = [], u = 0; u < f; u++)
        if ((o = k[u]) && 16 & o.__u) {
            for (_ = 0, p = a.length; _ < p;)
                a[y = _ + p >> 1] < o.__i ? _ = y + 1 : p = y;
            a[_] = o.__i, s[u] = _ + 1;
        }
    for (_ = a.length; u--;)
        s[u] && (s[u] == _ ? _-- : k[u].__u |= 4);
} if (d)
    for (u = 0; u < v; u++)
        !(e = r[u]) || 2 & e.__u || (e.__e == i && (i = S(e)), F(e, e)); return i; }
function I(n, t, r, i) { var f, u, o, e, l; if ("function" == typeof n.type) {
    if (n.props.__P)
        return t;
    if (f = n.__k)
        for (u = 0; u < f.length; u++)
            (o = f[u]) && (o.__ = n, t = I(o, t, r, !1));
    return t;
} for (t && !t.parentNode && (t = S(n)) && !t.parentNode && (t = null), e = n.__e, l = t; l && 8 == l.nodeType;)
    l = l.nextSibling; for (e != l && (!i && r.moveBefore && e.parentNode ? r.moveBefore(e, t) : r.insertBefore(e, t || null)), t = e; (t = t && t.nextSibling) && 8 == t.nodeType && !t.data.startsWith("$s");)
    ; return t; }
function q(n, t) { return t = t || [], null != n && "boolean" != typeof n && (w(n) ? n.some(function (n) { q(n, t); }) : t.push(n)), t; }
function A(n, t, r, i) { var f, u = n.key, o = n.type, e = t[r], l = e && !(2 & e.__u); if (null === e && null == u || l && u == e.key && o == e.type)
    return r; if (i > (l ? 1 : 0)) {
    for (f = r - 1; f >= 0; f--)
        if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
            return f;
    for (f = r + 1; f < t.length; f++)
        if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
            return f;
} return -1; }
function O(n, t, r) { null == r && (r = ""), "-" == t[0] ? n.setProperty(t, r) : n[t] = r; }
function P(n, t, r, i, f) { var u, o; if ("style" == t)
    if ("string" == typeof r)
        n.style.cssText = r;
    else {
        if ("string" == typeof i && (n.style.cssText = i = ""), i)
            for (t in i)
                r && t in r || O(n.style, t);
        if (r)
            for (t in r)
                i && r[t] === i[t] || O(n.style, t, r[t]);
    }
else if ("o" == t[0] && "n" == t[1])
    "function" != typeof r && (r = null), (n.__e || (n.__e = {}))[t] = r, r && "function" == typeof i || (o = a[t] || (a[t] = T(t)), (n.__a || (n.__a = {}))[t] = c, u = t != (t = t.replace(l, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? n.addEventListener(t, o, u) : n.removeEventListener(t, o, u));
else {
    if ("http://www.w3.org/2000/svg" == f)
        t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t && "height" != t && "href" != t && "list" != t && "form" != t && "tabIndex" != t && "download" != t && "rowSpan" != t && "colSpan" != t && "role" != t && "popover" != t && t in n)
        try {
            return void (n[t] = null == r ? "" : r);
        }
        catch (n) { }
    if ("function" == typeof r)
        return;
    null == r || !1 === r && "-" != t[4] ? n.removeAttribute(t) : n.setAttribute(t, "popover" == t && 1 == r ? "" : r);
} }
function T(t) { return function (r) { var i = this.__e; if (i) {
    if (i = i[t], null == r[e])
        r[e] = c++;
    else if (r[e] < this.__a[t])
        return;
    return i(n.event ? n.event(r) : r);
} }; }
function N(t, r, i, f, u, o, e, l, c, a) { var s, p, v, w, d, k, b, m, M, C, j, H, I, q, A, O, P, T, N = r.type; if (r.constructor !== h)
    return null; 128 & i.__u && (c = 32 & i.__u, s = i.__c.__z) && (r.__u |= c, p = o = [], 8 == s.nodeType ? l = V(s, o) : o.push(s), l = o[0] || l), (s = n.__b) && s(r); n: if ("function" == typeof N) {
    v = e.length;
    try {
        if (m = r.props, M = (s = N.prototype) && s.render, C = (s = N.contextType) && f[s.__c], j = s ? C ? C.props.value : s.__ : f, (w = i.__c) ? (r.__c = w, 2 & w.__g && (w.__g |= 1)) : (M ? r.__c = w = new N(m, j) : (r.__c = w = new x(m, j), w.constructor = N, w.render = G), C && C.sub(w), w.state || (w.state = {}), w.__n = f, w.__g |= 8, w.__h = [], w.__k = []), M && (w.__s || (w.__s = w.state), N.getDerivedStateFromProps && (w.__s == w.state && (w.__s = _({}, w.__s)), _(w.__s, N.getDerivedStateFromProps(m, w.__s)))), d = w.props, k = w.state, w.__v = r, i.__c) {
            if (m !== d && M && !N.getDerivedStateFromProps && w.componentWillReceiveProps && w.componentWillReceiveProps(m, j), r.__v == i.__v && !(8 & w.__g) || !(4 & w.__g) && w.shouldComponentUpdate && !1 === w.shouldComponentUpdate(m, w.__s, j)) {
                r.__v != i.__v && (w.props = m, w.state = w.__s, w.__g &= -9), r.__e = i.__e, r.__k = i.__k, r.__k.some(function (n) { n && (n.__ = r); }), y.push.apply(w.__h, w.__k), w.__k = [], w.__h.length && e.push(w), l = S(i);
                break n;
            }
            w.componentWillUpdate && w.componentWillUpdate(m, w.__s, j), M && w.componentDidUpdate && w.__h.push(function () { w.componentDidUpdate(d, k, b); });
        }
        else
            M && !N.getDerivedStateFromProps && w.componentWillMount && w.componentWillMount(), M && w.componentDidMount && w.__h.push(w.componentDidMount);
        w.context = j, w.props = m, w.__P = t, w.__g &= -5, H = n.__r, I = M ? 1 : 25;
        do {
            w.__g &= -9, H && H(r), s = w.render(w.props, w.state = w.__s, w.context);
        } while (8 & w.__g && --I);
        M && (y.push.apply(w.__h, w.__k), w.__k = []), w.state = w.__s, w.getChildContext && (f = _({}, f, w.getChildContext())), M && i.__c && w.getSnapshotBeforeUpdate && (b = w.getSnapshotBeforeUpdate(d, k)), q = s && s.type === $ && null == s.key ? s.props.children : s, m.__P && (s = l, u = (t = m.__P).namespaceURI, c = o = null, i.props && i.props.__P != t && (i.__k.some(function (n) { n && F(n, n); }), i.__k = null), l = i.__k && S(i, 0)), l = L(t, q, r, i, f, u, o, e, l, c, a), m.__P && (r.__e = null, l = s), r.__u &= -161, p && p.some(g), w.__h.length && e.push(w), 1 & w.__g && (w.__g &= -4);
    }
    catch (t) {
        if (e.length = v, r.__v = null, c || o)
            if (t && t.then) {
                if (r.__u |= 128 | c, o) {
                    for (~(P = o.indexOf(l || void 0)) || (P = o.length); (T = o[P - 1]) && 8 == T.nodeType;)
                        P--;
                    for (; P < o.length; P++)
                        if (T = o[P])
                            if (o[P] = null, A) {
                                if (T == O)
                                    break;
                            }
                            else {
                                if (8 != T.nodeType)
                                    break;
                                T.data.startsWith("$s") && (O = V(A = T));
                            }
                }
                if (!A) {
                    for (; l && 8 == l.nodeType && l.nextSibling;)
                        l = l.nextSibling;
                    A = l;
                }
                (s = V(A = r.__c.__z || (r.__c.__z = A))) ? (r.__e = A, l = s) : r.__e = l, l = l && l.nextSibling;
            }
            else
                o && o.some(g);
        else
            r.__e = i.__e;
        r.__k || (r.__k = i.__k || []), r.__k.some(function (n) { n && (n.__ = r); }), t && t.then || z(r), (s = i.__c) && s.__v != r && ((r.__c = s).__v = r), n.__e(t, r, i);
    }
}
else
    l = r.__e = D(i.__e, r, i, f, u, o, e, c, a, t); return (s = n.diffed) && s(r), l; }
function V(n, t) { if (n && 8 == n.nodeType && n.data.startsWith("$s"))
    for (var r = 1; n = n.nextSibling;) {
        if (8 == n.nodeType)
            if (n.data.startsWith("$s"))
                r++;
            else if (n.data.startsWith("/$s") && !--r)
                return n;
        t && t.push(n);
    } }
function z(n) { n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(z)); }
function B(t, r, i) { for (var f = 0; f < i.length;)
    E(i[f++], i[f++], i[f++]); n.__c && n.__c(r, t), t.some(function (r) { try {
    t = r.__h, r.__h = [], t.some(function (n) { n.call(r); });
}
catch (t) {
    n.__e(t, r.__v);
} }); }
function D(t, r, i, f, u, o, e, l, c, a) { var s, h, y, w, _, k, b, m, M = i.props || p, $ = r.props, x = r.type; if ("svg" == x ? u = "http://www.w3.org/2000/svg" : "math" == x ? u = "http://www.w3.org/1998/Math/MathML" : u || (u = "http://www.w3.org/1999/xhtml"), o)
    for (s = 0; s < o.length; s++)
        if ((_ = o[s]) && (x ? _.localName == x : 3 == _.nodeType)) {
            t = _, o[s] = null;
            break;
        } if (!t) {
    if (m = a.ownerDocument || document, !x)
        return m.createTextNode($);
    t = m.createElementNS(u, x, $.is ? $ : a), l && (n.__m && n.__m(r, o), l = !1), o = null;
} if (x) {
    if (a = "template" == x && t.content || t, o = "textarea" == x && null != $.defaultValue ? null : o && d.call(a.childNodes), !l && o)
        for (M = {}, s = 0; s < t.attributes.length; s++)
            M[(_ = t.attributes[s]).name] = _.value;
    for (s in M)
        _ = M[s], "dangerouslySetInnerHTML" == s ? y = _ : "children" == s || s in $ || "value" == s && "defaultValue" in $ || "checked" == s && "defaultChecked" in $ || P(t, s, null, _, u);
    for (s in $)
        _ = $[s], "children" == s ? w = _ : "dangerouslySetInnerHTML" == s ? h = _ : "value" == s ? k = _ : "checked" == s ? b = _ : l && "function" != typeof _ || M[s] === _ || P(t, s, _, M[s], u);
    h ? (l || y && (h.__html == y.__html || h.__html == t.innerHTML) || (t.innerHTML = h.__html), r.__k = []) : (y && (t.textContent = ""), ("foreignObject" == x || "http://www.w3.org/1998/Math/MathML" == u && v.test(x)) && (u = "http://www.w3.org/1999/xhtml"), L(a, w, r, i, f, u, o, e, o ? o[0] : i.__k && S(i, 0), l, c), o && o.some(g)), l && "textarea" != x || (s = "value", "progress" == x && null == k ? t.removeAttribute(s) : null == k || k === t[s] && ("progress" != x || k) || P(t, s, k, M[s], u), s = "checked", null != b && b != t[s] && P(t, s, b, M[s], u));
}
else
    M === $ || l && t.data == $ || (t.data = $); return t; }
function E(t, r, i, f) { try {
    "function" == typeof t ? r ? r.__x = t(r) || 1 : f && (f = f.__c || f.__e) && (r = f.__x) && (f.__x = null, "function" == typeof r ? r() : t(null)) : t.current = r;
}
catch (t) {
    n.__e(t, i);
} }
function F(t, r, i) { var f, u, o, e; if (n.unmount && n.unmount(t), !(f = t.ref) || f.current && f.current != t.__e || E(f, null, r, t), f = t.__c) {
    if (f.componentWillUnmount)
        try {
            f.componentWillUnmount();
        }
        catch (t) {
            n.__e(t, r);
        }
    f.__P = f.__n = null;
} if (f = t.__k)
    for (e = 0; e < f.length; e++)
        f[e] && F(f[e], r, "function" != typeof t.type || i && !t.props.__P); i || ((f = t.__c) && (f = f.__z) && (u = V(f, o = [])) && (f == t.__e && o.some(g), g(u), g(f)), g(t.__e)), t.__e = t.__c = t.__ = null; }
function G(n, t, r) { return this.constructor(n, r); }
function J(t, r) { var i, f, u, o; n.__ && n.__(t, r), 9 == r.nodeType && (r = r.documentElement), f = (i = t && 32 & t.__u) ? null : r.__k, r.__k = m($, { children: [t] }), u = [], o = [], N(r, r.__k, f || p, p, r.namespaceURI, f ? null : r.firstChild ? d.call(r.childNodes) : null, u, f ? f.__e : r.firstChild, i, o), B(u, r.__k, o), r.__k.props.children = null; }
function K(n, t) { n && "object" == typeof n && (n.__u |= 32), J(n, t); }
function Q(n) { function t(n) { var r, i; return this.getChildContext || (r = new Set, (i = {})[t.__c] = this, this.getChildContext = function () { return i; }, this.shouldComponentUpdate = function (n) { this.props.value != n.value && r.forEach(function (n) { n.__g |= 4, C(n); }); }, this.sub = function (n) { r.add(n); var t = n.componentWillUnmount; n.componentWillUnmount = function () { r.delete(n), t && t.call(n); }; }), n.children; } return t.__c = "__cC" + s++, t.__ = n, t.Provider = (t.Consumer = function (n, t) { return n.children(t); }).contextType = t, t; }
function R(n) { return n.children; }
function U(n, t) { return m(R, { __P: t, children: n }); }
exports.options = n = { __e: function (n, t, r, i) { for (var f, o, e; t = t.__;)
        if ((f = t.__c) && (t = f.__v) && !(1 & f.__g)) {
            f.__g |= 4;
            try {
                if ((e = (o = f.constructor) && o.getDerivedStateFromError) && f.setState(o.getDerivedStateFromError(n)), f.componentDidCatch && (f.componentDidCatch(n, i || {}), e = 1), e && 8 & f.__g)
                    return void (f.__g |= 2);
            }
            catch (t) {
                n = t;
            }
        } throw u = 0, n; } }, t = 0, exports.isValidElement = r = function (n) { return null != n && n.constructor === h; }, x.prototype.setState = function (n, t) { var r = this.__s; r && r != this.state || (r = this.__s = _({}, this.state)), "function" == typeof n && (n = n(_({}, r), this.props)), n && (_(r, n), this.__v && (t && this.__k.push(t), C(this))); }, x.prototype.forceUpdate = function (n) { this.__v && (this.__g |= 4, n && this.__h.push(n), C(this)); }, x.prototype.render = $, i = [], u = 0, o = function (n, t) { return n.__v.__b - t.__v.__b; }, e = Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;


};
const {render}=__r("compat.js"),{jsx,jsxs,Fragment}=__r("jsx.js"),{HomeView}=__r("views_home_tsx.js"),{Header}=__r("components_Header_tsx.js"),{Footer}=__r("components_Footer_tsx.js"),{NextPage}=__r("components_NextPage_tsx.js"),{getDict}=__r("lib_i18n_ts.js");
const t=getDict("de");const root=document.createElement("div");root.style.display="contents";document.body.append(root);
render(jsxs(Fragment,{children:[jsx(Header,{lang:"de"}),jsxs("main",{children:[jsx(HomeView,{lang:"de"}),jsx(NextPage,{lang:"de",labels:t.nav,label:t.ui.nextLabel,hint:t.ui.nextHint})]}),jsx(Footer,{lang:"de"})]}),root);