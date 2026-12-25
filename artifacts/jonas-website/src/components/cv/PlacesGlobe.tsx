"use client";

// Globus aus Punkten mit den Orten darauf. Die Orte sind echte Knöpfe über der Zeichenfläche: ein kurzer Stiel hebt sie
// von der Kugel ab, so bleiben auch Aachen und München getrennt lesbar. Ziehen dreht, ein Klick öffnet den Ort.
import { useEffect, useRef, type RefObject } from "react";
import type { MapPlace } from "@/lib/cv-shared";
import type { Globe, View } from "@/lib/globe";
import { Icon } from "./LogoTile";

/** Höhe des Stiels über dem Boden (1 = Boden). Nachbarn bekommen verschiedene Höhen. */
const STEM: Record<string, number> = { muenchen: 1.2, berkeley: 1.12, aachen: 1.03, madrid: 1.05, juja: 1.07 };

export function PlacesGlobe({ places, aria, api, onOpen, onReady, onFail }: {
  places: MapPlace[]; aria: string; api: RefObject<Globe | null>;
  onOpen: (key: string) => void; onReady: () => void; onFail: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<Record<string, HTMLButtonElement | null>>({});
  const stems = useRef<Record<string, SVGLineElement | null>>({});
  const feet = useRef<Record<string, SVGCircleElement | null>>({});
  const done = useRef({ onReady, onFail });
  done.current = { onReady, onFail };

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv) return;
    let globe: Globe | null = null, gone = false, seen = false, starting = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const start = async () => {
      starting = true;
      try {
        const { createGlobe, project } = await import("@/lib/globe");
        if (gone) return;
        const onFrame = (view: View, shown: number) => {
          const half = cv.clientWidth / 2, room = half < 240 ? 4 : 48;
          for (const p of places) {
            const foot = project(p, view), head = project(p, view, STEM[p.key] ?? 1.07);
            const pin = pins.current[p.key], stem = stems.current[p.key], dot = feet.current[p.key];
            if (!pin || !stem || !dot) continue;
            const vis = Math.max(0, Math.min(1, (foot.z + 0.02) / 0.12)) * Math.max(0, Math.min(1, (shown - 0.75) / 0.25));
            const x = half * (1 + head.x), y = half * (1 - head.y), fx = half * (1 + foot.x), fy = half * (1 - foot.y);
            pin.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
            pin.style.opacity = vis.toFixed(2);
            pin.style.visibility = vis < 0.05 ? "hidden" : "visible";
            // Passt der Name rechts nicht mehr hin (Handy), steht er unter dem Punkt.
            const name = pin.lastElementChild as HTMLElement;
            pin.classList.toggle("gpin--under", !pin.classList.contains("gpin--left") && x + pin.offsetWidth / 2 + name.offsetWidth + 5 > half * 2 + room);
            pin.style.zIndex = String(2 + Math.round(foot.z * 10));
            stem.setAttribute("x1", fx.toFixed(1)); stem.setAttribute("y1", fy.toFixed(1));
            stem.setAttribute("x2", x.toFixed(1)); stem.setAttribute("y2", y.toFixed(1));
            stem.style.opacity = dot.style.opacity = vis.toFixed(2);
            dot.setAttribute("cx", fx.toFixed(1)); dot.setAttribute("cy", fy.toFixed(1));
          }
        };
        globe = createGlobe(cv, { still, onFrame, onLost: () => { api.current = null; done.current.onFail(); } });
        api.current = globe;
        globe.visible(seen);
        done.current.onReady();
      } catch { if (!gone) done.current.onFail(); }
    };

    // Erst laden, wenn der Abschnitt fast zu sehen ist; außerhalb des Bildschirms rechnet nichts.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !starting) { near.disconnect(); void start(); } }, { rootMargin: "500px" });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; globe?.visible(seen); }, { threshold: 0.12 });
    near.observe(el);
    view.observe(el);

    // Ziehen dreht. Auf dem Handy bleibt senkrechtes Wischen das Scrollen der Seite (touch-action: pan-y).
    let last: [number, number] | null = null;
    const down = (e: PointerEvent) => { if (e.button) return; last = [e.clientX, e.clientY]; };
    const move = (e: PointerEvent) => {
      if (last && globe) {
        const k = 115 / cv.clientWidth, dx = e.clientX - last[0], dy = e.clientY - last[1];
        if (!el.hasPointerCapture(e.pointerId)) { if (Math.hypot(dx, dy) < 5) return; el.setPointerCapture(e.pointerId); }
        globe.drag(-dx * k, e.pointerType === "mouse" ? dy * k : 0);
        last = [e.clientX, e.clientY];
      } else if (globe && e.pointerType === "mouse") {
        const r = el.getBoundingClientRect();
        globe.lean(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
      }
    };
    const up = () => { last = null; };
    const leave = () => { if (!last) globe?.lean(0, 0); };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    return () => {
      gone = true;
      near.disconnect(); view.disconnect();
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("pointerleave", leave);
      globe?.destroy();
      api.current = null;
    };
  }, [places, api]);

  return (
    <div ref={box} className="globe" role="group" aria-label={aria}>
      <canvas ref={canvas} aria-hidden="true" />
      <svg className="globe__stems" aria-hidden="true" focusable="false">
        {places.map((p) => (
          <g key={p.key}>
            <line ref={(n) => { stems.current[p.key] = n; }} />
            <circle r="2.5" ref={(n) => { feet.current[p.key] = n; }} />
          </g>
        ))}
      </svg>
      {places.map((p) => (
        <button key={p.key} type="button" ref={(n) => { pins.current[p.key] = n; }} aria-label={p.name} onClick={() => onOpen(p.key)}
          className={`gpin${p.badge ? " gpin--badge" : ""}${p.label === "left" || p.key === "aachen" ? " gpin--left" : ""}`}>
          {p.badge ? <Icon name={p.badge === "home" ? "home" : "pin"} /> : null}
          <span className="gpin__l" aria-hidden="true">{p.name}</span>
        </button>
      ))}
    </div>
  );
}
