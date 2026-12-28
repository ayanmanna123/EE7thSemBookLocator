import { useMemo } from "react";

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function clampByte(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function lerpColor(c1, c2, t) {
  return [
    c1[0] + (c2[0] - c1[0]) * t,
    c1[1] + (c2[1] - c1[1]) * t,
    c1[2] + (c2[2] - c1[2]) * t,
  ];
}

function sampleBilinearPalette(palette, u, v) {
  // palette: [topLeft, topRight, bottomLeft, bottomRight] in hex
  const tl = hexToRgb(palette[0]);
  const tr = hexToRgb(palette[1]);
  const bl = hexToRgb(palette[2]);
  const br = hexToRgb(palette[3]);
  const top = lerpColor(tl, tr, u);
  const bottom = lerpColor(bl, br, u);
  return lerpColor(top, bottom, v);
}

const DEFAULT_PALETTES = {
  "syllabus-sem7": ["#cbd5e1", "#93c5fd", "#e2e8f0", "#7dd3fc"],
  "org-electric-drive": ["#f6c978", "#7db8e8", "#c2925a", "#4a90d9"],
  "org-computer-network": ["#f5a6d3", "#818cf8", "#e0f2fe", "#3b82f6"],
  "org-iot": ["#68b86a", "#a7e0a0", "#3a8f5c", "#84cc7a"],
  "org-power-generation-economy": ["#f59e0b", "#fcd34d", "#b45309", "#5c9ead"],
  "org-principal-of-management": ["#fbcfe8", "#f9a8d4", "#e879a9", "#f4d1dc"],
  "org-ai": ["#d8a4c8", "#9d5fa8", "#e9c6dd", "#6d3b7d"],
  // PYQ subject keys
  "electric-drive": ["#f6c978", "#7db8e8", "#c2925a", "#4a90d9"],
  "computer-network": ["#f5a6d3", "#818cf8", "#e0f2fe", "#3b82f6"],
  iot: ["#68b86a", "#a7e0a0", "#3a8f5c", "#84cc7a"],
  "power-generation-economy": ["#f59e0b", "#fcd34d", "#b45309", "#5c9ead"],
  "principal-of-management": ["#fbcfe8", "#f9a8d4", "#e879a9", "#f4d1dc"],
  ai: ["#d8a4c8", "#9d5fa8", "#e9c6dd", "#6d3b7d"],
  dip: ["#67e8f9", "#38bdf8", "#0d9488", "#99f6e4"],
  eeca: ["#a3c96e", "#f3f6dc", "#5f8d4e", "#dce7b7"],
  "embedded-system": ["#fb923c", "#fdba74", "#c2410c", "#fde68a"],
  "control-system-3": ["#94a3b8", "#5eead4", "#475569", "#cbd5e1"],
};

export function LowPolyPattern({
  seed = "default",
  palette,
  cols = 6,
  rows = 3,
  className = "",
}) {
  const triangles = useMemo(() => {
    const colors = palette || DEFAULT_PALETTES[seed] || DEFAULT_PALETTES["syllabus-sem7"];
    const rand = mulberry32(hashSeed(seed));
    const width = 400;
    const height = 160;
    const cellW = width / cols;
    const cellH = height / rows;

    // Build jittered vertex grid with locked outer edges for seamless fill
    const points = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        const isEdgeX = c === 0 || c === cols;
        const isEdgeY = r === 0 || r === rows;
        const jitterX = isEdgeX ? 0 : (rand() - 0.5) * cellW * 0.72;
        const jitterY = isEdgeY ? 0 : (rand() - 0.5) * cellH * 0.72;
        rowPts.push([c * cellW + jitterX, r * cellH + jitterY]);
      }
      points.push(rowPts);
    }

    const tris = [];
    const pushTri = (a, b, c) => {
      const cx = (a[0] + b[0] + c[0]) / 3;
      const cy = (a[1] + b[1] + c[1]) / 3;
      const u = Math.max(0, Math.min(1, cx / width));
      const v = Math.max(0, Math.min(1, cy / height));
      const base = sampleBilinearPalette(colors, u, v);
      // Slight facet brightness jitter gives the authentic crisp low-poly look
      const shade = (rand() - 0.5) * 34;
      const fill = `rgb(${clampByte(base[0] + shade)}, ${clampByte(
        base[1] + shade
      )}, ${clampByte(base[2] + shade)})`;
      tris.push({
        pts: `${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(
          1
        )},${b[1].toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`,
        fill,
      });
    };

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p00 = points[r][c];
        const p10 = points[r][c + 1];
        const p01 = points[r + 1][c];
        const p11 = points[r + 1][c + 1];
        if (rand() > 0.5) {
          pushTri(p00, p10, p11);
          pushTri(p00, p11, p01);
        } else {
          pushTri(p00, p10, p01);
          pushTri(p10, p11, p01);
        }
      }
    }

    return tris;
  }, [seed, palette, cols, rows]);

  return (
    <svg
      viewBox="0 0 400 160"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      {triangles.map((t, i) => (
        <polygon
          key={i}
          points={t.pts}
          fill={t.fill}
          stroke={t.fill}
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}
