// Erde aus Punkten, direkt in WebGL (keine Bibliothek). Siehe docs/style-guide.md, Abschnitt 6a „Globus“.
// Aufbau in Schichten, damit später Bögen zwischen den Orten (über `project`) oder ein anderer Anfang der Punkte
// (Attribut a_from, z. B. aus dem Logo) dazukommen können, ohne den Rest zu ändern.
//   1. Kugel: eine Fläche mit weichem Rand (Königsblau, Himmelblau)
//   2. Punkte: Fibonacci-Spirale; Land hell und von vorn gut lesbar, Meer nur als feiner Schimmer am Rand
// Die Lage der Punkte geht einmal an die Grafikkarte, danach pro Bild nur wenige Werte.
import data from "@/data/globe-land.json";

export type View = { lat: number; lon: number };
export type Projected = { x: number; y: number; z: number };
export type Globe = {
  /** Zur Ansicht drehen; ohne Dauer sofort. */
  fly: (to: View, ms?: number) => void;
  /** Drehung (in Grad) durch Ziehen. */
  drag: (dLon: number, dLat: number) => void;
  /** Leichte Neigung zur Maus, je −1 bis 1. */
  lean: (x: number, y: number) => void;
  /** Ort hervorheben (Punkte ringsum heller) oder nichts. */
  focus: (at: View | null) => void;
  /** Ruhiges Hin- und Herdrehen an oder aus. */
  idle: (on: boolean) => void;
  /** Rechnet nur, solange der Globus zu sehen ist. */
  visible: (on: boolean) => void;
  destroy: () => void;
};

const RAD = Math.PI / 180;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Kameraabstand in Kugelradien: leichte Perspektive. */
const CAM = 6;
/** Kugelradius im Verhältnis zur halben Bildbreite. */
export const RADIUS = 0.8;
/** Anfang: über dem Atlantik, damit alle Orte von Berkeley bis Juja zu sehen sind. */
export const REST: View = { lat: 30, lon: -38 };
const SWAY = 26, SWAY_S = 46;

const clampLat = (v: number) => Math.max(-70, Math.min(70, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Ort auf der Kugel in Bildkoordinaten (−1 bis 1, y nach oben). `h` ist die Höhe über dem Boden (1 = Boden). z > 0: vorn. */
export function project(at: View, view: View, h = 1): Projected {
  const p = at.lat * RAD, l = (at.lon - view.lon) * RAD, p0 = view.lat * RAD;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  const s = (CAM / (CAM - z * h)) * RADIUS * h;
  return { x: x * s, y: y * s, z };
}

const HEAD = `precision highp float;
`;
const DOT_VS = `${HEAD}
attribute vec4 a_pos;   // xyz auf der Kugel, w: 1 = Land, 0 = Meer
attribute vec3 a_from;  // Anfang der Einblendung
attribute float a_rnd;
uniform mat3 u_rot;
uniform float u_in, u_px, u_dpr;
uniform vec4 u_focus;
varying vec4 v_col;
varying float v_soft;
const vec3 HIMMEL = vec3(.455,.686,.859), BABY = vec3(.51,.769,.961), WEISS = vec3(.98);
void main(){
  float t = clamp(u_in * 1.7 - a_rnd * .7, 0., 1.);
  t = 1. - pow(1. - t, 3.);
  vec3 n = u_rot * a_pos.xyz;
  vec3 p = u_rot * mix(a_from, a_pos.xyz, t);
  float s = ${CAM.toFixed(1)} / (${CAM.toFixed(1)} - p.z);
  gl_Position = vec4(p.xy * s * ${RADIUS.toFixed(2)}, 0., 1.);
  float land = a_pos.w;
  float rim = pow(1. - abs(n.z), 2.4);
  float light = clamp(dot(n, normalize(vec3(-.55, .6, .6))), 0., 1.);
  float near = smoothstep(.9925, .9995, dot(a_pos.xyz, u_focus.xyz)) * u_focus.w;
  float front = smoothstep(-.02, .16, n.z);
  float a = land > .5 ? mix(.05, .5 + .5 * light, front) : (.05 + .5 * rim) * mix(.2, 1., front);
  a *= mix(1., mix(.5, 1., smoothstep(0., .55, n.z)), land); // zum Rand hin liegen die Punkte dichter
  a = min(1., a + near * land * .5) * t;
  vec3 c = mix(HIMMEL, BABY, light);
  c = mix(c, WEISS, clamp(pow(light, 3.) * .55 * land + near * .8, 0., 1.));
  v_col = vec4(c * a, a);
  gl_PointSize = max(1.2 * u_dpr, u_px * s * (land > .5 ? .64 + .2 * near : .34) * mix(.75, 1., front));
  v_soft = max(.3, 2. / gl_PointSize);
}`;
const DOT_FS = `${HEAD}
varying vec4 v_col;
varying float v_soft;
void main(){
  float d = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = v_col * (1. - smoothstep(1. - v_soft, 1., d));
}`;
const BALL_VS = `${HEAD}
attribute vec2 a_q;
varying vec2 v_p;
void main(){ v_p = a_q; gl_Position = vec4(a_q, 0., 1.); }`;
const BALL_FS = `${HEAD}
varying vec2 v_p;
uniform float u_in, u_px;
const vec3 HIMMEL = vec3(.455,.686,.859), BABY = vec3(.51,.769,.961), KOENIG = vec3(.11,.169,.212);
void main(){
  float k = ${(RADIUS * CAM / Math.sqrt(CAM * CAM - 1)).toFixed(4)};
  float r = length(v_p) / k;
  float side = .55 + .45 * dot(normalize(v_p + 1e-5), normalize(vec2(-.55, .6)));
  float fade = smoothstep(0., .7, u_in);
  float inside = 1. - smoothstep(1. - 2. / u_px, 1., r);
  float z = sqrt(max(0., 1. - r * r));
  vec3 body = mix(KOENIG * .62, KOENIG * 1.25, clamp(dot(vec3(v_p / k, z), normalize(vec3(-.55, .6, .6))), 0., 1.));
  body += HIMMEL * pow(1. - z, 3.2) * .55 * side;
  float halo = exp(-max(0., r - 1.) * 15.) * (1. - inside) * .34 * side * smoothstep(1.25, 1.08, r);
  gl_FragColor = vec4(body * inside + BABY * halo, inside + halo) * fade;
}`;

function program(gl: WebGLRenderingContext, vs: string, fs: string): WebGLProgram {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "WebGL");
  return p;
}

/** Punkte der Fibonacci-Kugel; vom Meer nur jeder dritte. Gleiche Formel wie in scripts/globe-dots.mjs. */
function dots() {
  const raw = atob(data.land), n = data.n;
  const out: number[] = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const land = (raw.charCodeAt(i >> 3) >> (i & 7)) & 1;
    if (!land && i % 3) continue;
    const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = (i * GOLDEN) % (2 * Math.PI);
    const x = r * Math.sin(a), z = r * Math.cos(a);
    const far = 1.05 + rnd() * 0.55; // Anfang: Staub knapp außerhalb der Kugel
    out.push(x, y, z, land, x * far, y * far, z * far, rnd());
  }
  return new Float32Array(out);
}

/** Baut den Globus. Wirft einen Fehler, wenn WebGL fehlt; dann zeigt die Seite die flache Karte. */
export function createGlobe(canvas: HTMLCanvasElement, opts: { still: boolean; onFrame: (view: View, shown: number) => void; onLost: () => void }): Globe {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  if (!gl) throw new Error("WebGL fehlt");
  const ball = program(gl, BALL_VS, BALL_FS), dot = program(gl, DOT_VS, DOT_FS);
  const uni = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const uBall = { in: uni(ball, "u_in"), px: uni(ball, "u_px") };
  const uDot = { rot: uni(dot, "u_rot"), in: uni(dot, "u_in"), px: uni(dot, "u_px"), dpr: uni(dot, "u_dpr"), focus: uni(dot, "u_focus") };

  // Eine Schicht: Puffer (einmal gefüllt) und seine Felder [Name, Größe]; `use` schaltet Programm und Felder ein.
  const layer = (p: WebGLProgram, values: Float32Array, fields: [string, number][]) => {
    const buf = gl.createBuffer(), stride = fields.reduce((n, f) => n + f[1], 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    const at = fields.map(([name, size]) => ({ loc: gl.getAttribLocation(p, name), size }));
    const use = () => {
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      let off = 0;
      for (const f of at) { gl.enableVertexAttribArray(f.loc); gl.vertexAttribPointer(f.loc, f.size, gl.FLOAT, false, stride * 4, off * 4); off += f.size; }
    };
    const off = () => at.forEach((f) => gl.disableVertexAttribArray(f.loc));
    return { use, off, count: values.length / stride };
  };
  const ballLayer = layer(ball, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), [["a_q", 2]]);
  const dotLayer = layer(dot, dots(), [["a_pos", 4], ["a_from", 3], ["a_rnd", 1]]);
  gl.enable(gl.BLEND);

  const view: View = { ...REST };
  let shown = opts.still ? 1 : 0;           // Einblendung 0 bis 1
  let sway = !opts.still, phase = 0;        // ruhiges Hin und Her
  let trip: { from: View; to: View; t: number; ms: number } | null = null;
  let spot: View | null = null, glow = 0;
  let leanTo = [0, 0], lean = [0, 0];
  let on = false, raf = 0, last = 0, cap = 2, slow = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, cap), px = Math.max(1, Math.round(canvas.clientWidth * dpr));
    if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
    return { px, dpr };
  };

  const draw = () => {
    const { px, dpr } = resize();
    const v: View = { lat: view.lat + lean[1] * 5, lon: view.lon + lean[0] * 7 };
    const cl = Math.cos(v.lon * RAD), sl = Math.sin(v.lon * RAD), cp = Math.cos(v.lat * RAD), sp = Math.sin(v.lat * RAD);
    gl.viewport(0, 0, px, px);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    ballLayer.use();
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(uBall.in, shown);
    gl.uniform1f(uBall.px, (px / 2) * RADIUS);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, ballLayer.count);
    ballLayer.off();
    dotLayer.use();
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); // Licht addiert sich, ohne auszubrennen (die Blautöne bleiben)
    // Spalten der Drehung: gleiche Rechnung wie project()
    gl.uniformMatrix3fv(uDot.rot, false, [cl, -sp * sl, cp * sl, 0, cp, sp, -sl, -sp * cl, cp * cl]);
    gl.uniform1f(uDot.in, shown);
    gl.uniform1f(uDot.dpr, dpr);
    gl.uniform1f(uDot.px, Math.sqrt((4 * Math.PI) / data.n) * (px / 2) * RADIUS);
    const f = spot ?? { lat: 0, lon: 0 };
    gl.uniform4f(uDot.focus, Math.cos(f.lat * RAD) * Math.sin(f.lon * RAD), Math.sin(f.lat * RAD), Math.cos(f.lat * RAD) * Math.cos(f.lon * RAD), glow);
    gl.drawArrays(gl.POINTS, 0, dotLayer.count);
    dotLayer.off();
    opts.onFrame(v, shown);
  };

  const tick = (now: number) => {
    raf = 0;
    const gap = last ? now - last : 16, dt = Math.min(gap, 50);
    last = now;
    // Schafft das Gerät die Bilder nicht, sinkt die Auflösung.
    if (shown >= 1 && gap < 400) { slow = gap > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 40 && cap > 1) { cap = Math.max(1, cap - 0.5); slow = 0; } }
    if (shown < 1) shown = Math.min(1, shown + dt / 1900);
    if (trip) {
      trip.t = Math.min(1, trip.t + dt / trip.ms);
      const k = ease(trip.t);
      view.lat = trip.from.lat + (trip.to.lat - trip.from.lat) * k;
      view.lon = trip.from.lon + (trip.to.lon - trip.from.lon) * k;
      if (trip.t >= 1) trip = null;
    } else if (sway) {
      phase += dt / 1000;
      view.lat += (REST.lat - view.lat) * 0.02;
      view.lon = REST.lon + SWAY * Math.sin((phase / SWAY_S) * 2 * Math.PI);
    }
    const target = spot ? 1 : 0;
    glow += (target - glow) * Math.min(1, dt / 160);
    lean = lean.map((x, i) => x + (leanTo[i] - x) * Math.min(1, dt / 260));
    draw();
    const busy = shown < 1 || trip || sway || Math.abs(target - glow) > 0.01 || lean.some((x, i) => Math.abs(x - leanTo[i]) > 0.002);
    if (on && busy) raf = requestAnimationFrame(tick); else last = 0;
  };
  const wake = () => { if (on && !raf) raf = requestAnimationFrame(tick); };

  const lost = (e: Event) => { e.preventDefault(); destroy(); opts.onLost(); };
  const ro = new ResizeObserver(() => wake());
  canvas.addEventListener("webglcontextlost", lost);
  ro.observe(canvas);
  function destroy() {
    on = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
  }

  return {
    fly(to, ms = 0) {
      sway = false;
      const lon = view.lon + ((((to.lon - view.lon) % 360) + 540) % 360) - 180; // kürzester Weg
      const goal = { lat: clampLat(to.lat), lon };
      if (ms <= 0 || opts.still) { trip = null; Object.assign(view, goal); } else trip = { from: { ...view }, to: goal, t: 0, ms };
      wake();
    },
    drag(dLon, dLat) { sway = false; trip = null; view.lon += dLon; view.lat = clampLat(view.lat + dLat); wake(); },
    lean(x, y) { if (opts.still) return; leanTo = [x, y]; wake(); },
    focus(at) { if (at) spot = at; else spot = null; wake(); },
    idle(v) { sway = v && !opts.still; phase = 0; wake(); },
    visible(v) { on = v; if (v) wake(); else { cancelAnimationFrame(raf); raf = 0; last = 0; } },
    destroy,
  };
}
