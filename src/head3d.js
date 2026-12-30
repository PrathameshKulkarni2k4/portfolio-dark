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
    const b = isFront ? Math.max(shade * 0.3, Math.pow(p.t, 0.62)) : bright;
    buf.push({ sx, sy, z: z2, b });
  }

  buf.sort((a, b) => a.z - b.z);

  const font = Math.max(3.5, Math.round(scale * 0.026));
  ctx.font = `${font}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let k = 0; k < buf.length; k++) {
    const q = buf[k];
    const idx = Math.min(RAMP.length - 1, Math.floor(q.b * (RAMP.length - 1)));
    const ch = RAMP[idx];
    if (ch === " ") continue;
    const a = 0.25 + q.b * 0.75;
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

/** Animate the head with one of the motions. Returns a stop function. */
export function animateHead(canvas, motion = "sway", baseYaw = 0, key = "about") {
  let raf = 0;
  let stopped = false;
  const start = performance.now();

  let last = 0;
  const loop = (now) => {
    if (stopped) return;
    if (now - last < 33) {
      raf = requestAnimationFrame(loop);
      return;
    }
    last = now;
    const t = now - start;
    const s = t / 1000;
    let yaw = baseYaw;
    let pitch = 0;

    if (motion === "spin") {
      yaw = baseYaw + s * 0.75;
      pitch = Math.sin(s * 0.5) * 0.08;
    }
    else if (motion === "sway") yaw = baseYaw + Math.sin(s * 0.6) * 0.55;
    else if (motion === "turn") yaw = baseYaw + Math.sin(s * 0.35) * 0.9;
    else if (motion === "nod") {
      pitch = Math.sin(s * 0.9) * 0.22;
      yaw = baseYaw + Math.sin(s * 0.4) * 0.35;
    } else if (motion === "bob") {
      yaw = baseYaw + Math.sin(s * 0.5) * 0.25;
      pitch = Math.sin(s * 0.8) * 0.1;
    }

    renderHead(canvas, yaw, pitch, t, key);
    raf = requestAnimationFrame(loop);
  };

  raf = requestAnimationFrame(loop);
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
  };
}
