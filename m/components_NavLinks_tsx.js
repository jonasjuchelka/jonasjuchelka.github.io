"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "./link.js";
import { usePathname } from "./nav.js";
import { useEffect, useRef } from "react";
import { localePath, stripLocale } from "./i18n_config_ts.js";
function useActive(lang) {
    const path = stripLocale(usePathname() || "/");
    return (href) => (href === "/" ? path === "/" : path.startsWith(href));
}
/** Menü oben (Mac). Aktuelle Seite: Himmelblau-Strich darunter, wie überall auf der Seite. */
export function NavLinks({ lang, items }) {
    const active = useActive(lang);
    return (_jsx(_Fragment, { children: items.map((n) => (_jsx("li", { className: n.key === "private" ? "nav__login-li" : "nav__li", children: _jsx(Link, { href: localePath(lang, n.href), className: n.key === "private" ? "nav__private" : undefined, "aria-current": active(n.href) ? "page" : undefined, "data-testid": `link-nav-${n.key}`, children: n.label }) }, n.href))) }));
}
const ICONS = {
    home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
    projects: "m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    blog: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4",
    contact: "M3 6h18v12H3zM3 7l9 6 9-6",
    private: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
};
/** Handy: alles hinter einem Hamburger-Knopf, der unten rechts schwebt. Das Menü klappt von unten als Blatt auf (Dialog), Login als Pille unten. */
export function MobileMenu({ lang, items, openLabel, closeLabel, title }) {
    const active = useActive(lang);
    const dlg = useRef(null);
    const btn = useRef(null);
    const path = usePathname();
    const close = () => dlg.current?.close();
    const open = () => { dlg.current?.showModal(); document.documentElement.classList.add("sheet-open"); };
    useEffect(() => { close(); }, [path]);
    useEffect(() => {
        const d = dlg.current;
        if (!d)
            return;
        const onClose = () => { document.documentElement.classList.remove("sheet-open"); btn.current?.focus(); };
        d.addEventListener("close", onClose);
        return () => d.removeEventListener("close", onClose);
    }, []);
    const login = items.find((n) => n.key === "private");
    return (_jsxs(_Fragment, { children: [_jsx("button", { ref: btn, type: "button", className: "burger", "aria-haspopup": "dialog", "aria-label": openLabel, onClick: open, "data-testid": "button-menu", children: _jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: _jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }) }) }), _jsx("dialog", { ref: dlg, className: "mnav", "aria-label": title, onClick: (e) => { if (e.target === dlg.current)
                    close(); }, children: _jsxs("div", { className: "mnav__p", children: [_jsxs("div", { className: "mnav__top", children: [_jsx("span", { className: "cv-label", children: title }), _jsx("button", { type: "button", className: "sheet__x", onClick: close, "aria-label": closeLabel, children: _jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: _jsx("path", { d: "M6 6l12 12M18 6 6 18" }) }) })] }), _jsx("ul", { className: "mnav__list", children: items.filter((n) => n.key !== "private").map((n) => (_jsx("li", { children: _jsxs(Link, { href: localePath(lang, n.href), onClick: close, "aria-current": active(n.href) ? "page" : undefined, children: [_jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: _jsx("path", { d: ICONS[n.key] ?? ICONS.home }) }), _jsx("span", { children: n.label })] }) }, n.href))) }), login ? (_jsx("p", { className: "mnav__login", children: _jsxs(Link, { href: localePath(lang, login.href), onClick: close, className: "btn", "aria-current": active(login.href) ? "page" : undefined, children: [_jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: _jsx("path", { d: ICONS.private }) }), login.label] }) })) : null] }) })] }));
}
