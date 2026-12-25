import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "./link.js";
import { BrandLogo } from "./components_BrandLogo_tsx.js";
import { GITHUB, LINKEDIN } from "./lib_site_ts.js";
import { getDict, localePath } from "./lib_i18n_ts.js";
export function Footer({ lang }) {
    const t = getDict(lang);
    return (_jsxs("footer", { className: "site-footer dark", children: [_jsxs("div", { className: "wrap site-footer__grid", children: [_jsxs("div", { children: [_jsx(BrandLogo, { className: "site-footer__logo" }), _jsx("p", { className: "site-footer__name", children: "Jonas Juchelka" }), _jsx("p", { className: "site-footer__line", lang: "en", children: t.footer.line })] }), _jsxs("ul", { className: "site-footer__links", "aria-label": t.ui.contactAria, children: [_jsx("li", { children: _jsx(Link, { href: localePath(lang, "/kontakt/"), children: t.footer.contact }) }), _jsx("li", { children: _jsx("a", { href: LINKEDIN, rel: "me noopener noreferrer", children: "LinkedIn" }) }), _jsx("li", { children: _jsx("a", { href: GITHUB, rel: "me noopener noreferrer", children: "GitHub" }) }), _jsx("li", { children: _jsx(Link, { href: "/feed.xml", prefetch: false, children: t.footer.rss }) })] }), _jsxs("ul", { className: "site-footer__links", "aria-label": t.ui.legalAria, children: [_jsx("li", { children: _jsx(Link, { href: localePath(lang, "/impressum/"), children: t.footer.imprint }) }), _jsx("li", { children: _jsx(Link, { href: localePath(lang, "/datenschutz/"), children: t.footer.privacy }) }), _jsx("li", { children: _jsx(Link, { href: localePath(lang, "/login/"), children: t.nav.private }) })] })] }), _jsx("div", { className: "wrap site-footer__base", children: _jsx("span", { children: t.footer.base }) })] }));
}
