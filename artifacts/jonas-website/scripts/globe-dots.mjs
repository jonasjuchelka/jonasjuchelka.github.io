// Erzeugt src/data/globe-land.json: welche der N Punkte der Fibonacci-Kugel auf Land liegen (1 Bit je Punkt).
// Quelle: Natural Earth 1:50 Mio. (gemeinfrei), als TopoJSON aus dem npm-Paket "world-atlas" (land-50m.json).
// Nur nötig, wenn sich die Punktzahl ändert. Aufruf (world-atlas und topojson-client liegen nicht im Repo):
//   node scripts/globe-dots.mjs <pfad>/world-atlas/land-50m.json <pfad>/topojson-client/dist/topojson-client.js [N]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const [, , atlas, topo, count] = process.argv;
if (!atlas || !topo) throw new Error("Aufruf: node scripts/globe-dots.mjs land-50m.json topojson-client.js [N]");
const N = Number(count ?? 40000);
const { feature } = createRequire(import.meta.url)(path.resolve(topo));
const world = JSON.parse(fs.readFileSync(atlas, "utf8"));
const geo = feature(world, world.objects.land);
const polys = (geo.features ?? [geo]).flatMap((f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates)).map((rings) => {
  let a = 180, b = 90, c = -180, d = -90;
  for (const [x, y] of rings[0]) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  return { rings, box: [a, b, c, d] };
});
const inRing = (r, x, y) => {
  let hit = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const isLand = (x, y) => polys.some(({ rings, box }) => x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3] && inRing(rings[0], x, y) && !rings.slice(1).some((h) => inRing(h, x, y)));

// Gleiche Formel wie in src/lib/globe.ts (fibonacci): y von oben nach unten, je Punkt um den goldenen Winkel weiter.
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const bits = new Uint8Array(Math.ceil(N / 8));
let land = 0;
for (let i = 0; i < N; i++) {
  const y = 1 - (2 * (i + 0.5)) / N, a = (i * GOLDEN) % (2 * Math.PI);
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = (Math.atan2(Math.sin(a), Math.cos(a)) * 180) / Math.PI;
  if (isLand(lon, lat)) { bits[i >> 3] |= 1 << (i & 7); land++; }
}
fs.writeFileSync(new URL("../src/data/globe-land.json", import.meta.url), JSON.stringify({ n: N, land: Buffer.from(bits).toString("base64") }) + "\n");
console.log(`${N} Punkte, ${land} auf Land (${((100 * land) / N).toFixed(1)} %)`);
