"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Orte, an denen ich gelebt habe: Globus (WebGL) mit Ortsliste. Ein Klick zeigt, was ich dort gemacht habe.
// Ohne WebGL 2 steht an derselben Stelle die flache Karte (Winkel-Tripel, Natural Earth).
import { useCallback, useEffect, useRef, useState } from "react";
import { useCvSheet } from "./components_cv_CvSheet_tsx.js";
import { Icon } from "./components_cv_LogoTile_tsx.js";
import { PlacesGlobe } from "./components_cv_PlacesGlobe_tsx.js";
/** So lange dreht sich der Globus zum Ort, bevor das Blatt aufgeht. */
const TURN = 750;
export function MapSection({ entries, places, t, lang, world, title, aria }) {
    const { sheet, openPlace } = useCvSheet({ entries, places, t, lang });
    const [mode, setMode] = useState("wait");
    const globe = useRef(null);
    const timer = useRef(0);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    const turn = useCallback((key) => {
        const p = places.find((x) => x.key === key);
        // Etwas südlich gezielt, damit Ort und Name über der Mitte stehen.
        if (p) {
            globe.current?.fly({ lat: p.lat - 12, lon: p.lon }, TURN);
            globe.current?.focus(p);
        }
    }, [places]);
    const open = useCallback((key) => {
        window.clearTimeout(timer.current);
        if (!globe.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            turn(key);
            openPlace(key);
            return;
        }
        turn(key);
        timer.current = window.setTimeout(() => openPlace(key), TURN);
    }, [openPlace, turn]);
    return (_jsxs(_Fragment, { children: [_jsx("section", { className: "home-map", "aria-labelledby": "map-h", children: _jsxs("div", { className: "wrap home-map__in", children: [_jsx("h2", { id: "map-h", className: "cv-h2", children: title }), _jsx("div", { className: `home-map__pic is-${mode}`, children: mode === "flat" ? (_jsxs("div", { className: "wmap", role: "group", "aria-label": aria, children: [_jsxs("svg", { viewBox: world.viewBox, "aria-hidden": "true", focusable: "false", children: [_jsx("path", { className: "wmap__sphere", d: world.sphere }), _jsx("path", { className: "wmap__grat", d: world.grat })] }), _jsx("span", { className: "wmap__land", "aria-hidden": "true" }), places.map((p) => (_jsx("button", { type: "button", className: `pin${p.badge ? " pin--badge" : ""}${p.badge === "now" ? " pin--now" : ""}${p.label === "left" || p.x > 75 ? " pin--left" : ""}${p.label === "none" ? " pin--quiet" : ""}`, style: { left: `${p.x}%`, top: `${p.y}%` }, onClick: () => open(p.key), "aria-label": p.name, children: _jsx("span", { className: "pin__l", "aria-hidden": "true", children: p.name }) }, p.key)))] })) : (_jsx(PlacesGlobe, { places: places, aria: aria, api: globe, onOpen: open, onReady: () => setMode("globe"), onFail: () => setMode("flat") })) }), _jsx("ul", { className: "places", children: places.map((p) => (_jsx("li", { children: _jsxs("button", { type: "button", className: "places__row", onClick: () => open(p.key), children: [_jsx("span", { className: "places__i", "aria-hidden": "true", children: p.badge ? _jsx(Icon, { name: p.badge === "home" ? "home" : "pin" }) : _jsx("i", {}) }), _jsxs("span", { className: "places__n", children: [p.name, p.badge ? _jsx("small", { children: p.badge === "home" ? t.home : t.now }) : null] }), _jsx("span", { className: "places__w", children: p.when })] }) }, p.key))) })] }) }), sheet] }));
}
