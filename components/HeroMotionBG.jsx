"use client";

import { useEffect, useRef } from "react";

// Cinematic hero background: morphing AI product silhouettes
// (glasses → pendant → earbuds → ring) drifting in forest space,
// with soft gold glow, slow parallax, and mouse reaction.

function ringPoints(n, cx, cy, rx, ry, phase = 0) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + phase;
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

function glassesShape(N = 140) {
  const pts = [];
  const each = Math.floor(N / 4);
  pts.push(...ringPoints(each, -0.5, 0, 0.35, 0.22));
  pts.push(...ringPoints(each, 0.5, 0, 0.35, 0.22));
  for (let i = 0; i < each; i++) {
    const t = i / each;
    pts.push([-0.15 + t * 0.3, -0.02 - Math.sin(t * Math.PI) * 0.05]);
  }
  const rest = N - pts.length;
  for (let i = 0; i < rest; i++) {
    const t = i / rest;
    const side = i % 2 === 0 ? -1 : 1;
    pts.push([side * (0.85 + t * 0.25), 0.04 + (side * 0.02)]);
  }
  return pts.slice(0, N);
}

function pendantShape(N = 140) {
  const pts = [];
  const body = Math.floor(N * 0.7);
  pts.push(...ringPoints(body, 0, 0.15, 0.38, 0.45));
  const chain = N - body;
  for (let i = 0; i < chain; i++) {
    const t = i / chain;
    const angle = t * Math.PI * 2;
    pts.push([Math.sin(angle * 3) * 0.02, -0.35 - t * 0.55]);
  }
  return pts.slice(0, N);
}

function earbudsShape(N = 140) {
  const pts = [];
  const pod = Math.floor(N / 2);
  pts.push(...ringPoints(Math.floor(pod * 0.7), -0.38, 0, 0.2, 0.28));
  for (let i = 0; i < Math.floor(pod * 0.3); i++) {
    const t = i / (pod * 0.3);
    pts.push([-0.38 + Math.sin(t * 3) * 0.015, 0.28 + t * 0.4]);
  }
  pts.push(...ringPoints(Math.floor(pod * 0.7), 0.38, 0, 0.2, 0.28));
  for (let i = 0; i < Math.floor(pod * 0.3); i++) {
    const t = i / (pod * 0.3);
    pts.push([0.38 + Math.sin(t * 3) * 0.015, 0.28 + t * 0.4]);
  }
  while (pts.length < N) pts.push([0, 0.9]);
  return pts.slice(0, N);
}

function ringShape(N = 140) {
  const pts = [];
  const outer = Math.floor(N * 0.6);
  pts.push(...ringPoints(outer, 0, 0, 0.55, 0.42));
  const inner = N - outer;
  pts.push(...ringPoints(inner, 0, 0, 0.32, 0.24, Math.PI));
  return pts.slice(0, N);
}

function lerp(a, b, t) { return a + (b - a) * t; }
function morphPoints(A, B, t) {
  const out = new Array(A.length);
  for (let i = 0; i < A.length; i++) {
    out[i] = [lerp(A[i][0], B[i][0], t), lerp(A[i][1], B[i][1], t)];
  }
  return out;
}
function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

export default function HeroMotionBG() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    let raf;
    const t0 = performance.now();

    const N = 100;
    const shapes = [glassesShape(N), pendantShape(N), earbudsShape(N), ringShape(N)];
    const CYCLE = 14000;
    const HOLD = 0.35;

    // Fewer particles for lighter frames.
    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00005,
      vy: (Math.random() - 0.5) * 0.00005,
      r: Math.random() * 1.5 + 0.4,
      a: Math.random() * 0.4 + 0.1,
      ph: Math.random() * Math.PI * 2,
    }));

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mouseRef.current.tx = e.clientX / window.innerWidth;
      mouseRef.current.ty = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    const onScroll = () => { scrollRef.current = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Throttle to ~45fps; this frees the main thread for GSAP without
    // visibly degrading the ambient motion.
    const FRAME_INTERVAL = 1000 / 45;
    let lastFrame = 0;

    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (now - lastFrame < FRAME_INTERVAL) return;
      lastFrame = now;

      const t = (now - t0) / 1000;

      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.04;
      const mx = mouseRef.current.x - 0.5;
      const my = mouseRef.current.y - 0.5;
      const scrollP = Math.min(scrollRef.current / 600, 1);

      const bgGrad = ctx.createRadialGradient(
        W * (0.5 + mx * 0.15), H * (0.5 + my * 0.12), 0,
        W * 0.5, H * 0.5, Math.max(W, H) * 0.8
      );
      bgGrad.addColorStop(0, "#1a3a2c");
      bgGrad.addColorStop(0.45, "#0e2a21");
      bgGrad.addColorStop(1, "#050f0c");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const glowX = W * (0.5 + Math.sin(t * 0.18) * 0.22 + mx * 0.08);
      const glowY = H * (0.42 + Math.cos(t * 0.12) * 0.15 + my * 0.08);
      const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, W * 0.55);
      glow.addColorStop(0, "rgba(245,201,69,0.28)");
      glow.addColorStop(0.3, "rgba(245,201,69,0.10)");
      glow.addColorStop(1, "rgba(245,201,69,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      const glow2X = W * (0.3 - mx * 0.05);
      const glow2Y = H * (0.7 + Math.sin(t * 0.2) * 0.1);
      const glow2 = ctx.createRadialGradient(glow2X, glow2Y, 0, glow2X, glow2Y, W * 0.35);
      glow2.addColorStop(0, "rgba(46,140,100,0.25)");
      glow2.addColorStop(1, "rgba(46,140,100,0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
        const alpha = p.a * (0.6 + 0.4 * Math.sin(t * 0.5 + p.ph));
        ctx.fillStyle = `rgba(245,220,150,${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x * W + mx * 30 * p.r, p.y * H + my * 20 * p.r, p.r * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      const cyclePos = ((now % CYCLE) / CYCLE) * shapes.length;
      const idxA = Math.floor(cyclePos) % shapes.length;
      const idxB = (idxA + 1) % shapes.length;
      const localT = cyclePos - Math.floor(cyclePos);
      let morphT;
      if (localT < HOLD) morphT = 0;
      else if (localT > 1 - HOLD) morphT = 1;
      else morphT = easeInOut((localT - HOLD) / (1 - 2 * HOLD));
      const pts = morphPoints(shapes[idxA], shapes[idxB], morphT);

      const cx = W * (0.5 + mx * 0.04);
      const cy = H * (0.52 + my * 0.03 - scrollP * 0.08);
      const scale = Math.min(W, H) * 0.45;
      const rot = Math.sin(t * 0.08) * 0.08 + mx * 0.12;
      const breath = 1 + Math.sin(t * 0.5) * 0.015;
      const cosR = Math.cos(rot), sinR = Math.sin(rot);

      const drawPath = (offsetR = 0) => {
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const [px, py] = pts[i];
          const rr = 1 + offsetR;
          const xr = px * rr * cosR - py * rr * sinR;
          const yr = px * rr * sinR + py * rr * cosR;
          const sx = cx + xr * scale * breath;
          const sy = cy + yr * scale * breath;
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
      };

      ctx.save();
      ctx.globalAlpha = 0.04;
      ctx.fillStyle = "#f5c945";
      for (let k = 4; k > 0; k--) {
        drawPath(k * 0.018);
        ctx.fill();
      }
      ctx.restore();

      drawPath(0);
      const bodyGrad = ctx.createLinearGradient(cx - scale, cy - scale, cx + scale, cy + scale);
      bodyGrad.addColorStop(0, "rgba(20,50,38,0.95)");
      bodyGrad.addColorStop(0.5, "rgba(8,24,18,0.98)");
      bodyGrad.addColorStop(1, "rgba(2,10,8,1)");
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(245,201,69,0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const glintX = cx + (mx * 0.9 - 0.2) * scale * 0.8;
      const glintY = cy + (my * 0.9 - 0.1) * scale * 0.8;
      const glint = ctx.createRadialGradient(glintX, glintY, 0, glintX, glintY, 60);
      glint.addColorStop(0, "rgba(255,240,180,0.8)");
      glint.addColorStop(1, "rgba(255,240,180,0)");
      ctx.fillStyle = glint;
      ctx.beginPath(); ctx.arc(glintX, glintY, 60, 0, Math.PI * 2); ctx.fill();

      const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    };

    if (!reduced) {
      raf = requestAnimationFrame(draw);
    } else {
      draw(performance.now());
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-motion"
      aria-hidden
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
    />
  );
}
