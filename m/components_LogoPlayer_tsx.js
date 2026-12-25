"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import Link from "./link.js";
import { usePathname } from "./nav.js";
import { useEffect, useRef } from "react";
/** Spielt die Logo-Animation bei jedem Seitenaufruf. Auf der Startseite erst, wenn die Leiste oben angekommen ist:
 *  dann fährt die weiße Insel herein, und J und Inselrand laufen gemeinsam nach links (site.css, „Logo und Animation“).
 *  Steht der Schriftzug wieder im Bild, verschwindet die Insel, damit der Name nie doppelt zu sehen ist. */
export function LogoPlayer({ href, label, children }) {
    const ref = useRef(null);
    const path = usePathname();
    useEffect(() => {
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
    return _jsx(Link, { ref: ref, href: href, className: "logo", "aria-label": label, children: children });
}
