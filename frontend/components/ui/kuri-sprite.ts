// Kuri, the 48×48 pixel battery mascot (design.md §1, §8.1). Ported from the
// Kuri pixel builder: only the drawing code and a few moves. Pixels carry a
// colour *role* key; kuri-banner.tsx maps each key to a token class.

const W = 48;
const M = W - 1;

type Pose = {
  eyes: "open" | "shiny" | "happy" | "closed" | "wink" | "tired" | "side";
  mouth: keyof typeof MOUTH;
  la: keyof typeof ARM;
  ra: keyof typeof ARM;
  dy: number;
  fx: keyof typeof FX;
  hold: number;
  /** Forces the body colour for this frame (the charging move fills up). */
  charge?: number;
};

export type MoveName = "idle" | "charging" | "low" | "wave" | "talk";

/** One path per colour key, ready for <path d>. */
export type KuriFrame = { hold: number; charge?: number; paths: [string, string][] };

const N4 = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

const EYES = {
  open: [".OO.", "OWOO", "OWOO", "OOOO", ".OO."],
  shiny: [".OO.", "OWOO", "OWOO", "OOWO", ".OO."],
  closed: ["....", "....", "....", "O..O", ".OO."],
  happy: ["....", ".OO.", "O..O", "....", "...."],
  tired: ["....", "....", "OOOO", "OWOO", ".OO."],
};
const BROW = {
  flat: [[1, 0], [2, 0], [3, 0]],
  up: [[1, -1], [2, -1], [3, -1]],
  worried: [[1, 0], [2, 0], [3, -1]],
};
const EYE_BROW: Record<keyof typeof EYES, keyof typeof BROW> = {
  open: "flat",
  shiny: "up",
  closed: "flat",
  happy: "up",
  tired: "worried",
};
const MOUTH = {
  smile: [[21, 0], [22, 1], [23, 1], [24, 1], [25, 1], [26, 0]],
  smirk: [[21, 1], [22, 1], [23, 1], [24, 1], [25, 0], [26, -1]],
  cat: [[21, 0], [22, 1], [23, 0], [24, 0], [25, 1], [26, 0]],
  grin: [[21, 0], [22, 0], [23, 0], [24, 0], [25, 0], [26, 0], [22, 1], [25, 1], [23, 2], [24, 2]],
  flat: [[22, 1], [23, 1], [24, 1], [25, 1]],
  frown: [[22, 1], [23, 0], [24, 0], [25, 1]],
  wavy: [[21, 1], [22, 0], [23, 1], [24, 1], [25, 0], [26, 1]],
  // For talking.
  open: [[22, 0], [23, 0], [24, 0], [25, 0], [22, 1], [23, 1], [24, 1], [25, 1], [23, 2], [24, 2]],
  o: [[23, 0], [24, 0], [22, 1], [25, 1], [23, 2], [24, 2]],
};
// Left arm: outline pixels, then the glove centre. The right arm mirrors it.
const ARM: Record<string, [number[][], [number, number]]> = {
  down: [[[14, 26], [13, 27], [13, 28], [13, 29]], [12, 31]],
  out: [[[14, 26], [13, 26], [12, 25], [11, 25]], [9, 24]],
  up: [[[14, 25], [13, 24], [13, 23], [12, 22]], [11, 20]],
  wave: [[[14, 25], [13, 24], [12, 23], [11, 22]], [9, 20]],
  hip: [[[14, 25], [13, 25], [12, 26], [12, 27]], [13, 29]],
};
const LEG = [[20, 38], [20, 39], [20, 40]];
const SHOE = [17, 18, 19, 20, 21].flatMap((x) => [[x, 41], [x, 42]]);

const SPRITE = {
  bolt: ["...LYY", "..YYY.", ".YYY..", "YYYYYY", "...YY.", "..YY..", ".YY...", ".Y...."],
  drop: ["..S..", ".SSS.", "SSSSS", "SHSSS", "SHSSS", ".SSS."],
  spark: ["..Y..", "..Y..", "YYLYY", "..Y..", "..Y.."],
};
type Effect = [keyof typeof SPRITE, number, number][];
const FX = {
  none: (): Effect => [],
  bolt: (t: number): Effect => [["bolt", 36, t - 11]],
  bolt2: (t: number): Effect => [["bolt", 36, t - 12], ["spark", 30, t - 12], ["spark", 42, t - 4]],
  sweat: (t: number): Effect => [["drop", 36, t + 2]],
  sparkle1: (t: number): Effect => [["spark", 4, t + 3], ["spark", 39, t + 10]],
  sparkle2: (t: number): Effect => [["spark", 6, t - 5], ["spark", 40, t + 1], ["spark", 3, t + 17]],
};

function build(f: Pose): (string | null)[] {
  const b: (string | null)[] = new Array(W * W).fill(null);
  const set = (x: number, y: number, c: string) => {
    if (x >= 0 && x < W && y >= 0 && y < W) b[y * W + x] = c;
  };
  const blob = (pts: number[][], col: (x: number, y: number, k: Set<string>) => string) => {
    const k = new Set(pts.map(([x, y]) => `${x},${y}`));
    for (const [x, y] of pts) for (const [dx, dy] of N4) if (!k.has(`${x + dx},${y + dy}`)) set(x + dx, y + dy, "O");
    for (const [x, y] of pts) set(x, y, col(x, y, k));
  };
  const mx = (x: number, mirror: boolean) => (mirror ? M - x : x);
  const x0 = 15;
  const x1 = M - x0;
  const jy = Math.min(0, f.dy);
  const bob = Math.max(0, f.dy);

  const shadow = Math.max(6, 18 - 2 * Math.floor(-jy / 2));
  for (let x = 24 - shadow / 2; x < 24 + shadow / 2; x++) set(x, 44, "sh");

  for (const mirror of [false, true]) {
    for (const [x, y] of LEG) set(mx(x, mirror), y + jy, "O");
    blob(
      SHOE.map(([x, y]) => [mx(x, mirror), y + jy]),
      (x, y, k) => (!k.has(`${x},${y - 1}`) && !k.has(`${mirror ? x + 1 : x - 1},${y}`) ? "s1" : "s0"),
    );
  }

  const T = 10 + jy + bob;
  const B = 37 + jy + bob;
  // Terminal nub on top.
  for (let y = T - 3; y < T; y++)
    for (let x = 20; x <= 27; x++) {
      if (y === T - 3 && (x === 20 || x === 27)) continue;
      set(x, y, y === T - 3 || x === 20 || x === 27 ? "O" : x === 26 ? "m1" : "m0");
    }
  // Body: rounded box, metal bands top and bottom, coloured middle.
  const R = [2, 1];
  const span = (y: number) => {
    const i = y - T < 2 ? R[y - T] : B - y < 2 ? R[B - y] : 0;
    return [x0 + i, x1 - i];
  };
  const inBody = (x: number, y: number) => {
    if (y < T || y > B) return false;
    const [a, c] = span(y);
    return x >= a && x <= c;
  };
  for (let y = T; y <= B; y++) {
    const [a, c] = span(y);
    for (let x = a; x <= c; x++) {
      const edge = !inBody(x - 1, y) || !inBody(x + 1, y) || !inBody(x, y - 1) || !inBody(x, y + 1);
      if (edge || y === T + 4 || y === B - 3) {
        set(x, y, "O");
        continue;
      }
      const shade = x >= c - 1;
      set(x, y, y < T + 4 || y > B - 3 ? (shade ? "m1" : "m0") : shade ? "b1" : "b0");
    }
  }
  for (let y = T + 6; y <= T + 12; y++) set(x0 + 1, y, "b2");
  for (const [dx, dy] of [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]) set(x0 + 4 + dx, T + 2 + dy, "m2");

  // Face.
  const ey = T + 8;
  const eyes: (keyof typeof EYES | "side")[] = f.eyes === "wink" ? ["open", "happy"] : [f.eyes, f.eyes];
  eyes.forEach((t, i) => {
    const shape = t === "side" ? "open" : t;
    const x = (i ? 27 : 17) + (t === "side" ? 1 : 0);
    EYES[shape].forEach((row, j) =>
      [...row].forEach((c, n) => {
        if (c !== ".") set(x + n, ey + j, c);
      }),
    );
    for (const [dx, dy] of BROW[EYE_BROW[shape]]) set(i ? M - (16 + dx) : 16 + dx, ey - 2 + dy, "O");
  });
  const my = ey + 7;
  for (const [x, d] of MOUTH[f.mouth]) set(x, my + d, "O");
  if (f.mouth === "grin") {
    set(23, my + 1, "tg");
    set(24, my + 1, "tg");
  }

  // Rubber-hose arms with gloves.
  const oy = T - 10;
  [f.la, f.ra].forEach((arm, i) => {
    const mirror = i === 1;
    const [line, [hx, hy]] = ARM[arm];
    for (const [x, y] of line) set(mx(x, mirror), y + oy, "O");
    const pts: number[][] = [];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) pts.push([mx(hx + dx, mirror), hy + dy + oy]);
    blob(pts, (x, y, k) => (!k.has(`${x},${y + 1}`) ? "g1" : "g0"));
  });

  // Effects, outlined where they touch empty space.
  const fx: number[][] = [];
  for (const [name, sx, sy] of FX[f.fx](T + 4))
    SPRITE[name].forEach((row, j) =>
      [...row].forEach((c, i) => {
        if (c === ".") return;
        set(sx + i, sy + j, c);
        fx.push([sx + i, sy + j]);
      }),
    );
  for (const [x, y] of fx)
    for (const [dx, dy] of N4) {
      const X = x + dx;
      const Y = y + dy;
      if (X >= 0 && X < W && Y >= 0 && Y < W && b[Y * W + X] === null) b[Y * W + X] = "O";
    }
  return b;
}

function toPaths(pixels: (string | null)[]): [string, string][] {
  const paths = new Map<string, string>();
  pixels.forEach((key, i) => {
    if (key) paths.set(key, `${paths.get(key) ?? ""}M${i % W} ${Math.floor(i / W)}h1v1h-1z`);
  });
  return [...paths];
}

const BASE: Pose = { eyes: "open", mouth: "smile", la: "down", ra: "down", dy: 0, fx: "none", hold: 1 };
const F = (o: Partial<Pose> = {}): Pose => ({ ...BASE, ...o });
const happy = { eyes: "happy", mouth: "grin" } as const;

const MOVES: Record<MoveName, { fps: number; frames: Pose[] }> = {
  idle: {
    fps: 6,
    frames: [
      F({ hold: 3 }),
      F({ dy: 1, hold: 3 }),
      F({ hold: 3 }),
      F({ dy: 1, hold: 2 }),
      F({ dy: 1, eyes: "closed" }),
      F({ dy: 1 }),
      F({ eyes: "side", mouth: "smirk", hold: 4 }),
      F({ dy: 1, eyes: "side", mouth: "smirk", hold: 2 }),
    ],
  },
  wave: {
    fps: 8,
    frames: [
      F({ ra: "out", mouth: "grin" }),
      F({ ra: "up", eyes: "wink", mouth: "grin" }),
      F({ ra: "wave", eyes: "wink", mouth: "grin" }),
      F({ ra: "up", eyes: "wink", mouth: "grin" }),
      F({ ra: "wave", eyes: "wink", mouth: "grin" }),
      F({ ra: "up", eyes: "wink", mouth: "grin", hold: 2 }),
      F({ ra: "out", la: "hip", mouth: "smirk", hold: 3 }),
    ],
  },
  // Mouth flaps while he speaks, plus a little hand gesture.
  talk: {
    fps: 8,
    frames: [
      F({ mouth: "open" }),
      F({ mouth: "smile" }),
      F({ mouth: "o", ra: "out" }),
      F({ mouth: "flat", ra: "out" }),
      F({ mouth: "open", dy: 1 }),
      F({ mouth: "smile", eyes: "happy" }),
      F({ mouth: "o" }),
      F({ mouth: "flat", hold: 2 }),
    ],
  },
  charging: {
    fps: 6,
    frames: [
      F({ charge: 20, fx: "bolt", eyes: "closed", mouth: "flat" }),
      F({ charge: 20, fx: "bolt2", eyes: "closed", mouth: "flat" }),
      F({ charge: 40, fx: "bolt", eyes: "closed", mouth: "cat" }),
      F({ charge: 60, fx: "bolt2", eyes: "closed", mouth: "cat" }),
      F({ charge: 80, fx: "bolt", eyes: "happy", mouth: "cat" }),
      F({ charge: 100, fx: "bolt2", ...happy }),
      F({ charge: 100, fx: "sparkle1", eyes: "shiny", mouth: "grin", la: "up", ra: "up", dy: -2, hold: 2 }),
      F({ charge: 100, fx: "sparkle2", ...happy, la: "up", ra: "up", hold: 2 }),
    ],
  },
  low: {
    fps: 4,
    frames: [
      F({ charge: 10, eyes: "tired", mouth: "wavy", fx: "sweat", hold: 2 }),
      F({ charge: 10, eyes: "tired", mouth: "wavy", fx: "sweat", dy: 1, hold: 2 }),
      F({ charge: 10, eyes: "closed", mouth: "wavy", dy: 1 }),
      F({ charge: 10, eyes: "tired", mouth: "frown", dy: 2, hold: 2 }),
    ],
  },
};

/** Every move, drawn once at module load: about 30 small frames. */
export const KURI_MOVES = Object.fromEntries(
  Object.entries(MOVES).map(([name, { fps, frames }]) => [
    name,
    { fps, frames: frames.map((f): KuriFrame => ({ hold: f.hold, charge: f.charge, paths: toPaths(build(f)) })) },
  ]),
) as Record<MoveName, { fps: number; frames: KuriFrame[] }>;
