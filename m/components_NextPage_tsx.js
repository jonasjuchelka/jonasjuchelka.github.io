"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// „Als Nächstes“ am Ende der vier Hauptseiten: ein großer Link zur nächsten Seite (Home → Projekte → Blog → Kontakt → Home).
// Wer ganz unten angekommen ist und weiterscrollt (Mausrad, Trackpad oder Wischen), landet automatisch dort.
// Der Balken im Link zeigt, wie weit es noch ist. Nichts wird doppelt angezeigt, es ist nur ein Link.
import Link from "./link.js";
import { usePathname, useRouter } from "./nav.js";
import { useEffect, useRef } from "react";
import { localePath, stripLocale } from "./i18n_config_ts.js";
const ORDER = ["/", "/projects/", "/blog/", "/kontakt/"];
const WHEEL_GOAL = 520; // so viel Scrollweg (px) über das Ende hinaus, bis es weitergeht
const TOUCH_GOAL = 150;
export function NextPage({ lang, labels, label, hint }) {
    const raw = stripLocale(usePathname() || "/");
    const path = raw.endsWith("/") ? raw : `${raw}/`;
    const router = useRouter();
    const ref = useRef(null);
    const i = ORDER.indexOf(path);
    const next = i < 0 ? null : ORDER[(i + 1) % ORDER.length];
    const href = next ? localePath(lang, next) : "";
    useEffect(() => {
        if (!next)
            return;
        const el = ref.current;
        let sum = 0, idle = 0, startY = -1, gone = false;
        const blocked = () => /\b(sheet-open|rd-open)\b/.test(document.documentElement.className);
        const atEnd = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const show = (v) => el?.style.setProperty("--np", String(Math.min(1, v)));
        const go = () => { if (gone)
            return; gone = true; show(1); router.push(href); };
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
    return (_jsx("nav", { className: "wrap nextpage", "aria-label": label, children: _jsxs(Link, { ref: ref, href: href, className: "nextpage__a", "data-testid": "link-next-page", children: [_jsx("span", { className: "cv-label", children: label }), _jsxs("span", { className: "nextpage__t", children: [labels[key], " ", _jsx("span", { "aria-hidden": "true", children: "\u2192" })] }), _jsx("span", { className: "nextpage__hint", children: hint }), _jsx("span", { className: "nextpage__bar", "aria-hidden": "true" })] }) }));
}
