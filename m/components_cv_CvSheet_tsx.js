"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Blatt für eine Station oder einen Ort: am Mac von rechts, auf dem Handy von unten. Immer mit Zurück-Knopf unten.
// Aufbau einer Station: ein Titelbild (wenn vorhanden), kleines Logo, dann Text. Keine weiteren Bilder.
import Link from "./link.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { localePath } from "./i18n_config_ts.js";
import { MEDIA } from "./lib_cv_shared_ts.js";
import { LogoTile } from "./components_cv_LogoTile_tsx.js";
export function Tags({ e, t }) {
    return (_jsxs("span", { className: "cv-tags", children: [e.now ? _jsx("span", { className: "cv-tag cv-tag--now", children: t.now }) : null, e.tags.map((x) => _jsx("span", { className: "cv-tag", children: x }, x))] }));
}
function Station({ e, t }) {
    return (_jsxs("article", { className: "st-detail", "aria-labelledby": `sheet-h-${e.id}`, children: [e.photo ? (_jsx("figure", { className: "cover", children: _jsx("img", { src: `${MEDIA}/fotos/${e.photo.file}`, alt: e.photo.alt, style: e.photo.focus ? { objectPosition: e.photo.focus } : undefined }) })) : _jsx("div", { className: "cover cover--plain", "aria-hidden": "true" }), _jsx("div", { className: "cover__logo", children: _jsx(LogoTile, { e: e }) }), _jsxs("p", { className: "cv-label", children: [e.date, e.place ? ` · ${e.place}` : ""] }), _jsx("h2", { id: `sheet-h-${e.id}`, children: e.title }), _jsx("p", { className: "st-detail__org", children: e.org }), _jsx(Tags, { e: e, t: t }), _jsxs("div", { className: "why", children: [_jsx("p", { className: "cv-label", children: t.why }), _jsx("p", { children: e.why })] }), e.text.map((p, i) => _jsx("p", { className: "st-detail__p", children: p }, i)), e.points.length ? (_jsxs(_Fragment, { children: [_jsx("h3", { children: t.did }), _jsx("ul", { className: "pts", children: e.points.map((p, i) => _jsx("li", { children: p }, i)) })] })) : null, e.links.length ? (_jsxs(_Fragment, { children: [_jsx("h3", { children: t.more }), _jsx("p", { className: "cv-links", children: e.links.map((l) => _jsxs("a", { className: "cv-chip", href: l.url, target: "_blank", rel: "noopener noreferrer", children: [l.label, " ", _jsx("span", { "aria-hidden": "true", children: "\u2197" })] }, l.url)) })] })) : null] }));
}
function Place({ p, list, t, lang, onOpen, onShowPlace }) {
    return (_jsxs("section", { "aria-labelledby": `sheet-h-${p.key}`, children: [_jsx("p", { className: "cv-label", children: p.when }), _jsx("h2", { id: `sheet-h-${p.key}`, children: p.name }), _jsx("p", { className: "st-detail__org", children: p.what }), list.length ? (_jsxs(_Fragment, { children: [_jsx("ul", { className: "plist", children: list.map((e) => (_jsx("li", { children: _jsxs("button", { type: "button", className: "plist__row", onClick: () => onOpen(e.id), children: [_jsx(LogoTile, { e: e, size: "sm" }), _jsxs("span", { className: "plist__t", children: [_jsx("span", { className: "cv-label", children: e.date }), _jsx("span", { className: "plist__title", children: e.title })] }), _jsx("span", { className: "cv-go", "aria-hidden": "true", children: "\u2192" })] }) }, e.id))) }), _jsx("p", { className: "plist__more", children: onShowPlace
                            ? _jsx("button", { type: "button", className: "btn btn--primary", onClick: () => onShowPlace(p.key), children: t.showInCv })
                            : _jsx(Link, { className: "btn btn--primary", href: `${localePath(lang, "/projects/")}?ort=${p.key}`, children: t.showInCv }) })] })) : _jsx("p", { className: "plist__none", children: t.noStations })] }));
}
/** Ein Blatt mit Stapel (Ort → Station). Gibt die Funktionen zum Öffnen und das Element zurück. */
export function useCvSheet({ entries, places, t, lang, onShowPlace, syncHash }) {
    const [stack, setStack] = useState([]);
    const ref = useRef(null);
    const opener = useRef(null);
    const top = stack[stack.length - 1];
    const close = useCallback(() => {
        setStack([]);
        if (syncHash && location.hash)
            history.replaceState(null, "", location.pathname + location.search);
    }, [syncHash]);
    const push = useCallback((it) => {
        if (!ref.current?.open)
            opener.current = document.activeElement;
        setStack((s) => [...s, it]);
        if (syncHash && it.kind === "station")
            history.replaceState(null, "", `#${it.id}`);
    }, [syncHash]);
    const openStation = useCallback((id) => push({ kind: "station", id }), [push]);
    const openPlace = useCallback((key) => push({ kind: "place", key }), [push]);
    const back = () => setStack((s) => s.slice(0, -1));
    useEffect(() => {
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
    useEffect(() => {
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
    const sheet = (_jsx("dialog", { ref: ref, className: "sheet", "aria-label": entry?.title ?? place?.name ?? t.station, onCancel: (ev) => { ev.preventDefault(); close(); }, onClick: (ev) => { if (ev.target === ref.current)
            close(); }, children: _jsxs("div", { className: "sheet__p", children: [_jsxs("div", { className: "sheet__top", children: [_jsx("span", { className: "sheet__grab", "aria-hidden": "true" }), _jsx("span", { className: "cv-label", children: place ? t.place : t.station }), _jsx("button", { type: "button", className: "sheet__x", onClick: close, "aria-label": t.close, children: _jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: _jsx("path", { d: "M6 6l12 12M18 6 6 18" }) }) })] }), _jsxs("div", { className: "sheet__body", children: [entry ? _jsx(Station, { e: entry, t: t }) : null, place ? _jsx(Place, { p: place, list: entries.filter((e) => e.loc === place.key), t: t, lang: lang, onOpen: openStation, onShowPlace: onShowPlace ? (k) => { close(); onShowPlace(k); } : undefined }) : null] }), _jsx("div", { className: "sheet__back", children: _jsxs("button", { type: "button", className: "btn", onClick: stack.length > 1 ? back : close, children: ["\u2039 ", prevName ? t.backTo.replace("{name}", prevName) : t.back] }) })] }) }));
    return { sheet, openStation, openPlace, close };
}
