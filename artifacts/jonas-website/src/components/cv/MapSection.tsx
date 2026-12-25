"use client";

// Orte, an denen ich gelebt habe: Globus (WebGL) mit Ortsliste. Ein Klick zeigt, was ich dort gemacht habe.
// Ohne WebGL steht an derselben Stelle die flache Karte (Winkel-Tripel, Natural Earth).
import { useCallback, useEffect, useRef, useState } from "react";
import type { CvEntry, MapPlace } from "@/lib/cv-shared";
import type { Globe } from "@/lib/globe";
import { useCvSheet, type SheetT } from "./CvSheet";
import { Icon } from "./LogoTile";
import { PlacesGlobe } from "./PlacesGlobe";

/** So lange dreht sich der Globus zum Ort, bevor das Blatt aufgeht. */
const TURN = 750;

export function MapSection({ entries, places, t, lang, world, title, aria }: {
  entries: CvEntry[]; places: MapPlace[]; t: SheetT; lang: string; title: string; aria: string;
  world: { viewBox: string; sphere: string; grat: string };
}) {
  const { sheet, openPlace } = useCvSheet({ entries, places, t, lang });
  const [mode, setMode] = useState<"wait" | "globe" | "flat">("wait");
  const globe = useRef<Globe | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const turn = useCallback((key: string) => {
    const p = places.find((x) => x.key === key);
    // Neben den Ort gezielt (südlich, zum Atlantik hin): so stehen die Stiele schräg und Aachen und München getrennt.
    if (p) { globe.current?.fly({ lat: p.lat - 26, lon: p.lon + (p.lon > -38 ? -14 : 20) }, TURN); globe.current?.focus(p); }
  }, [places]);
  const open = useCallback((key: string) => {
    window.clearTimeout(timer.current);
    if (!globe.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { turn(key); openPlace(key); return; }
    turn(key);
    timer.current = window.setTimeout(() => openPlace(key), TURN);
  }, [openPlace, turn]);

  return (
    <>
    <section className="home-map" aria-labelledby="map-h">
      <div className="wrap home-map__in">
        <h2 id="map-h" className="cv-h2">{title}</h2>
        <div className={`home-map__pic is-${mode}`}>
          {mode === "flat" ? (
            <div className="wmap" role="group" aria-label={aria}>
              <svg viewBox={world.viewBox} aria-hidden="true" focusable="false">
                <path className="wmap__sphere" d={world.sphere} />
                <path className="wmap__grat" d={world.grat} />
              </svg>
              <span className="wmap__land" aria-hidden="true" />
              {places.map((p) => (
                <button key={p.key} type="button" className={`pin${p.badge ? " pin--badge" : ""}${p.badge === "now" ? " pin--now" : ""}${p.label === "left" || p.x > 75 ? " pin--left" : ""}${p.label === "none" ? " pin--quiet" : ""}`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={() => open(p.key)} aria-label={p.name}>
                  <span className="pin__l" aria-hidden="true">{p.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <PlacesGlobe places={places} aria={aria} api={globe} onOpen={open} onReady={() => setMode("globe")} onFail={() => setMode("flat")} />
          )}
        </div>
        <ul className="places">
          {places.map((p) => (
            <li key={p.key}>
              <button type="button" className="places__row" onClick={() => open(p.key)}>
                <span className="places__i" aria-hidden="true">{p.badge ? <Icon name={p.badge === "home" ? "home" : "pin"} /> : <i />}</span>
                <span className="places__n">{p.name}{p.badge ? <small>{p.badge === "home" ? t.home : t.now}</small> : null}</span>
                <span className="places__w">{p.when}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
    {/* außerhalb des dunklen Abschnitts, damit das Blatt die normalen Farben hat */}
    {sheet}
    </>
  );
}
