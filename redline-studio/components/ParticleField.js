"use client";
import { useEffect, useRef } from "react";

// Red particles that drift, get pulled toward the cursor, and leave a glowing trail.
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999, active: false };
    let w = 0, h = 0, raf, ambient = [], trail = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(100, Math.min(200, Math.round(w / 14)));
      ambient = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: 1 + Math.random() * 2.2,
      }));
    };

    const onMove = (e) => {
      const b = host.getBoundingClientRect();
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.active = true;
      for (let i = 0; i < 3; i++) {
        trail.push({ x: mouse.x, y: mouse.y, vx: (Math.random() - 0.5) * 2.2, vy: (Math.random() - 0.5) * 2.2, r: 1.5 + Math.random() * 3, life: 1 });
      }
      if (trail.length > 160) trail.splice(0, trail.length - 160);
    };
    const onLeave = () => { mouse.active = false; };

    const dot = (x, y, r, a) => {
      if (r <= 0.05 || a <= 0) return; // FIX 1: arc() throws on a negative radius
      ctx.fillStyle = `rgba(230,30,50,${a * 0.18})`; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 6.283); ctx.fill();
      ctx.fillStyle = `rgba(255,70,85,${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    };

    const frame = () => {
      raf = requestAnimationFrame(frame); // FIX 2: schedule next frame first
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ambient) {
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
          if (d < 240 && d > 1) { const f = (1 - d / 240) * 0.09; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
          if (d < 130) {
            ctx.strokeStyle = `rgba(230,30,50,${(1 - d / 130) * 0.5})`; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
        p.vx *= 0.97; p.vy *= 0.97;
        p.x += p.vx + (Math.random() - 0.5) * 0.15; p.y += p.vy + (Math.random() - 0.5) * 0.15;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        dot(p.x, p.y, p.r, 0.75);
      }
      trail = trail.filter((t) => t.life > 0.2);
      for (const t of trail) {
        t.x += t.vx; t.y += t.vy; t.vx *= 0.96; t.vy *= 0.96;
        t.life = Math.max(0, t.life - 0.02); // FIX 3: life can never go negative
        dot(t.x, t.y, t.r * t.life, t.life);
      }
      ctx.globalCompositeOperation = "source-over";
    };

    resize();
    window.addEventListener("resize", resize);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}