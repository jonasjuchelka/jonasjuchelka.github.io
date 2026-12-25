"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Globus aus Punkten mit den Orten darauf. Die Orte sind echte Knöpfe über der Zeichenfläche: ein kurzer Stiel hebt sie
// von der Kugel ab, so bleiben auch Aachen und München getrennt lesbar. Ziehen dreht, ein Klick öffnet den Ort.
import { useEffect, useRef } from "react";
import { Icon } from "./components_cv_LogoTile_tsx.js";
/** Höhe des Stiels über dem Boden (1 = Boden). Nachbarn bekommen verschiedene Höhen. */
const STEM = { muenchen: 1.17, berkeley: 1.12, aachen: 1.1, madrid: 1.06, juja: 1.07 };
export function PlacesGlobe({ places, aria, api, onOpen, onReady, onFail }) {
    const box = useRef(null);
    const canvas = useRef(null);
    const pins = useRef({});
    const stems = useRef({});
    const feet = useRef({});
    const done = useRef({ onReady, onFail });
    done.current = { onReady, onFail };
    useEffect(() => {
        const el = box.current, cv = canvas.current;
        if (!el || !cv)
            return;
        let globe = null, gone = false, seen = false, starting = false;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const start = async () => {
            starting = true;
            try {
                const { createGlobe, project } = await import("./lib_globe_ts.js");
                if (gone)
                    return;
                const onFrame = (view, shown) => {
                    const half = cv.clientWidth / 2;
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
            catch {
                if (!gone)
                    done.current.onFail();
            }
        };
        // Erst laden, wenn der Abschnitt fast zu sehen ist; außerhalb des Bildschirms rechnet nichts.
        const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !starting) {
            near.disconnect();
            void start();
        } }, { rootMargin: "500px" });
        const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; globe?.visible(seen); }, { threshold: 0.12 });
        near.observe(el);
        view.observe(el);
        // Ziehen dreht. Auf dem Handy bleibt senkrechtes Wischen das Scrollen der Seite (touch-action: pan-y).
        let last = null;
        const down = (e) => { if (e.button)
            return; last = [e.clientX, e.clientY]; };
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
        const leave = () => { if (!last)
            globe?.lean(0, 0); };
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
    return (_jsxs("div", { ref: box, className: "globe", role: "group", "aria-label": aria, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("svg", { className: "globe__stems", "aria-hidden": "true", focusable: "false", children: places.map((p) => (_jsxs("g", { children: [_jsx("line", { ref: (n) => { stems.current[p.key] = n; } }), _jsx("circle", { r: "2.5", ref: (n) => { feet.current[p.key] = n; } })] }, p.key))) }), places.map((p) => (_jsxs("button", { type: "button", ref: (n) => { pins.current[p.key] = n; }, "aria-label": p.name, onClick: () => onOpen(p.key), className: `gpin${p.badge ? " gpin--badge" : ""}${p.label === "left" || p.key === "aachen" ? " gpin--left" : ""}`, children: [p.badge ? _jsx(Icon, { name: p.badge === "home" ? "home" : "pin" }) : null, _jsx("span", { className: "gpin__l", "aria-hidden": "true", children: p.name })] }, p.key)))] }));
}
