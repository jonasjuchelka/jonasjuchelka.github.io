import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { LanguageSwitcher } from "./components_LanguageSwitcher_tsx.js";
import { LogoMark } from "./components_LogoMark_tsx.js";
import { LogoPlayer } from "./components_LogoPlayer_tsx.js";
import { MobileMenu, NavLinks } from "./components_NavLinks_tsx.js";
import { ThemeToggle } from "./components_ThemeToggle_tsx.js";
import { NAV_PATHS, translateEndpoint } from "./lib_site_ts.js";
import { LANGUAGES, availableLocales, getDict, localePath } from "./lib_i18n_ts.js";
export function Header({ lang }) {
    const t = getDict(lang);
    const locales = availableLocales().map((code) => ({ code, name: LANGUAGES[code].name }));
    const items = NAV_PATHS.map((n) => ({ href: n.href, key: n.key, label: t.nav[n.key] }));
    return (_jsx(_Fragment, { children: _jsx("header", { className: "site-header", children: _jsxs("div", { className: "wrap site-header__inner", children: [_jsx(LogoPlayer, { href: localePath(lang, "/"), label: t.ui.homeAria, children: _jsx(LogoMark, {}) }), _jsx("nav", { "aria-label": t.ui.mainNav, className: "site-header__nav", children: _jsxs("ul", { className: "nav", children: [_jsx(NavLinks, { lang: lang, items: items }), _jsx("li", { children: _jsx(ThemeToggle, { darkLabel: t.blog.themeDark, lightLabel: t.blog.themeLight }) }), _jsx("li", { children: _jsx(LanguageSwitcher, { lang: lang, locales: locales, t: t.lang, endpoint: translateEndpoint() }) }), _jsx("li", { className: "nav__burger-li", children: _jsx(MobileMenu, { lang: lang, items: items, openLabel: t.nav.menuOpen, closeLabel: t.nav.menuClose, title: t.nav.menu }) })] }) })] }) }) }));
}
