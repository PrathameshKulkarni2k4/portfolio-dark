/* ------------------------------------------------------------------ */
/* Symbol 3D head — a point cloud built from the heightmap, drawn in    */
/* glyphs on a 2D canvas. No photos, no WebGL.                         */
/* ------------------------------------------------------------------ */

import { HEADS, PROFILE, HEAD_W, HEAD_H } from "./head.js";

const RAMP = " .`',:;~-=+*x#%&@";

/** Build the point cloud once: a head-shaped ellipsoid with the relief. */
function buildPoints(HEAD) {
  const pts = [];
  const cx = (HEAD_W - 1) / 2;
  const cy = (HEAD_H - 1) / 2;
  for (let j = 0; j < HEAD_H; j++) {
    for (let i = 0; i < HEAD_W; i++) {
      const v = HEAD[j][i];
      const u = (i - cx) / (HEAD_W / 2);
      const w = (j - cy) / (HEAD_H / 2);
      const r2 = u * u + w * w * 0.96;
      if (r2 >= 1) continue;
      const z0 = Math.sqrt(Math.max(0, 1 - r2));

      // --- front shell: ellipsoid + the photo relief ---
      if (v >= 0.03) {
        const gx = (HEAD[j][Math.min(HEAD_W - 1, i + 1)] - HEAD[j][Math.max(0, i - 1)]) * 3;
        const gy = (HEAD[Math.min(HEAD_H - 1, j + 1)][i] - HEAD[Math.max(0, j - 1)][i]) * 3;
        const nz = 1 / Math.sqrt(gx * gx + gy * gy + 1);
        const dp = PROFILE[j] || 1;
        pts.push({
          x: u * 1.05,
          y: -w * 1.12,
          z: z0 * 0.72 * dp + v * 0.34 * dp - 0.55,
          nx: -gx * nz,
          ny: -gy * nz,
          nz,
          t: v,
        });
      }

      // --- back shell: a smooth closed volume so it reads as a head from any angle ---
      if ((i + j) % 2 !== 0) continue; // half the density — the back is smooth anyway
      const bn = 1 / Math.sqrt(u * u + w * w + z0 * z0 + 1e-6);
      pts.push({
        x: u * 1.05,
        y: -w * 1.12,
        z: -z0 * 0.72 * (PROFILE[j] || 1) - 0.55,
        nx: u * bn,
        ny: -w * bn,
        nz: -z0 * bn,
        t: 0.22,
      });
    }
  }
  return pts;
}

const CACHE = {};
function pointsFor(key) {
  if (!CACHE[key]) CACHE[key] = buildPoints(HEADS[key] || HEADS.about);
  return CACHE[key];
}

function drawHead(ctx, w, h, yaw, pitch, t, key) {
  const POINTS = pointsFor(key);
  ctx.clearRect(0, 0, w, h);

  const cy_ = Math.cos(yaw);
  const sy_ = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  const f = 3.4;
  const scale = Math.min(w, h) * 0.46;
  const cxp = w / 2;
  const cyp = h / 2;

  const buf = [];
  for (let k = 0; k < POINTS.length; k++) {
    const p = POINTS[k];
    // rotate around Y
    const x1 = p.x * cy_ + p.z * sy_;
    const z1 = -p.x * sy_ + p.z * cy_;
    // rotate around X
    const y2 = p.y * cp - z1 * sp;
    const z2 = p.y * sp + z1 * cp;

    const persp = f / (f + z2);
    const sx = cxp + x1 * scale * persp;
    const sy = cyp - y2 * scale * persp;

    // light: fixed from the upper left, plus a slow sweep so the face reads
    const lx = Math.sin(t * 0.0006) * 0.8 - 0.35;
    const lz = 1;
    const ln = Math.hypot(lx, lz);
    const shade = Math.max(
      0,
      (p.nx * lx + p.ny * -0.45 + p.nz * lz) / ln
    );
    const bright = 0.18 + shade * 0.82;
    // on the front of the face the photo's own brightness carries the likeness
    const isFront = p.nz > 0.15;
    const b = isFront ? Math.min(1, Math.max(shade * 0.3, Math.pow(p.t, 0.5) * 1.25)) : bright * 0.55;
    buf.push({ sx, sy, z: z2, b });
  }

  buf.sort((a, b) => a.z - b.z);

  const font = Math.max(3.2, Math.round(scale * 0.019));
  ctx.font = `${font}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let k = 0; k < buf.length; k++) {
    const q = buf[k];
    const idx = Math.min(RAMP.length - 1, 3 + Math.floor(q.b * (RAMP.length - 4)));
    const ch = RAMP[idx];
    if (ch === " ") continue;
    const a = 0.45 + q.b * 0.55;
    ctx.fillStyle = `rgba(206, 232, 214, ${a.toFixed(3)})`;
    ctx.fillText(ch, q.sx, q.sy);
  }
}

/** Draw one frame. */
export function renderHead(canvas, yaw = 0, pitch = 0, t = 0, key = "about") {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || canvas.width;
  const h = canvas.clientHeight || canvas.height;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawHead(ctx, w, h, yaw, pitch, t, key);
}

/** Drag the head left/right for a full 360°, up/down to tilt. No auto-spin. */
export function attachHeadDrag(canvas, key = "about", startYaw = 0) {
  let yaw = startYaw;
  let pitch = 0;
  let dragging = false;
  let lx = 0;
  let ly = 0;

  renderHead(canvas, yaw, pitch, 0, key);

  canvas.style.pointerEvents = "auto";
  canvas.style.touchAction = "none";
  canvas.style.cursor = "grab";

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lx = e.clientX;
    ly = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lx) * 0.011;
    pitch = Math.max(-0.45, Math.min(0.45, pitch + (e.clientY - ly) * 0.006));
    lx = e.clientX;
    ly = e.clientY;
    renderHead(canvas, yaw, pitch, 0, key);
  });

  const end = (e) => {
    dragging = false;
    canvas.style.cursor = "grab";
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
}
