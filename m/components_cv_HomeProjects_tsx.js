"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Startseite: oben nur die aktuellen Projekte als kompakte Knöpfe (führen auf /projects/ und öffnen dort das Blatt),
// darunter die letzten Stationen als Karten mit Foto. Keine große Bühne, damit die Startseite kurz bleibt.
import Link from "./link.js";
import { localePath } from "./i18n_config_ts.js";
import { MEDIA } from "./lib_cv_shared_ts.js";
import { useCvSheet } from "./components_cv_CvSheet_tsx.js";
import { LogoTile } from "./components_cv_LogoTile_tsx.js";
export function HomeProjects({ entries, places, t, lang, labels }) {
    const { sheet, openStation } = useCvSheet({ entries, places, t, lang });
    const pinned = entries.filter((e) => e.kind === "station" && e.pinned);
    const recent = entries.filter((e) => e.kind === "station" && !e.pinned).slice(0, 6);
    const projects = localePath(lang, "/projects/");
    return (_jsxs("section", { className: "wrap cv-sec home-proj", id: "projekte", "aria-labelledby": "hp-h", children: [_jsx("p", { className: "cv-pinned", children: labels.eyebrow }), _jsx("h2", { id: "hp-h", className: "cv-h2", children: labels.title }), pinned.length ? (_jsx("ul", { className: "home-proj__now", "aria-label": labels.eyebrow, children: pinned.map((e) => (_jsx("li", { children: _jsxs(Link, { className: "stage__tab", href: `${projects}#${e.id}`, "data-testid": `link-home-pinned-${e.id}`, children: [_jsx(LogoTile, { e: e, size: "sm" }), _jsx("span", { children: e.title })] }) }, e.id))) })) : null, _jsx("h3", { className: "home-proj__h", children: labels.path }), _jsx("ul", { className: "cards", children: recent.map((e) => (_jsx("li", { children: _jsxs("a", { className: "card", href: `${projects}#${e.id}`, onClick: (ev) => { ev.preventDefault(); openStation(e.id); }, children: [e.photo ? (_jsx("span", { className: "card__pic", children: _jsx("img", { src: `${MEDIA}/fotos/${e.photo.file}`, alt: "", loading: "lazy", decoding: "async", style: e.photo.focus ? { objectPosition: e.photo.focus } : undefined }) })) : _jsx("span", { className: "card__pic card__pic--plain", children: _jsx(LogoTile, { e: e, size: "lg" }) }), _jsxs("span", { className: "card__body", children: [_jsx("span", { className: "cv-label", children: e.date }), _jsx("span", { className: "card__t", children: e.title }), _jsx("span", { className: "card__o", children: e.org })] })] }) }, e.id))) }), _jsx("p", { className: "more", children: _jsxs(Link, { href: projects, "data-testid": "link-home-projects", children: [labels.all, " \u2192"] }) }), sheet] }));
}
