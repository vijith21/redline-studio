"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const N = 7; // tendril blobs

// Goo-filtered blobs stretch toward the cursor like a symbiote.
// When the cursor enters the button, the tendrils collapse and the body swells to absorb it.
export default function SymbioteButton({ href, children, tone = "red" }) {
  const wrap = useRef(null);
  const pill = useRef(null);
  const blobs = useRef([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 0 }));
    let mx = -9999, my = -9999, raf, sc = 1, ox = 0, oy = 0;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("pointermove", onMove);

    const tick = () => {
      const el = wrap.current;
      if (el) {
        const b = el.getBoundingClientRect();
        const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
        const dx = mx - cx, dy = my - cy, dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist, uy = dy / dist;
        const inside = Math.abs(dx) < b.width / 2 && Math.abs(dy) < b.height / 2;
        const range = b.width / 2 + 180;
        const s = Math.max(0, 1 - dist / range); // pull strength 0..1
        const maxLen = Math.max(0, Math.min(dist - 14, b.width / 2 + 30 + 120 * s));
        const base = b.height / 2;

        st.forEach((o, i) => {
          const t = (i + 1) / N;
          let tx = 0, ty = 0, tr = 0;
          if (inside) {
            if (i === 0) { tx = dx; ty = dy; tr = 26; }       // bulge swallowing the cursor
          } else if (s > 0) {
            const len = base * 0.4 + (maxLen - base * 0.4) * t;
            tx = ux * len; ty = uy * len;
            tr = base * (0.62 - 0.45 * t) * (0.35 + s);        // thinner toward the tip
          }
          const k = inside ? 0.3 : 0.34 - i * 0.03;              // outer blobs lag = stretchy
          o.x += (tx - o.x) * k; o.y += (ty - o.y) * k; o.r += (tr - o.r) * 0.25;
          const n = blobs.current[i];
          if (n) n.style.transform = `translate(${o.x}px,${o.y}px) scale(${Math.max(o.r, 0) / 20})`;
        });

        const targetSc = inside ? 1.07 : 1 + 0.04 * s;
        sc += (targetSc - sc) * 0.2;
        ox += (ux * 5 * s - ox) * 0.2; oy += (uy * 5 * s - oy) * 0.2;
        if (pill.current) pill.current.style.transform = `translate(${ox}px,${oy}px) scale(${sc})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  const body = tone === "red" ? "bg-crimson" : "bg-snow";
  const text = tone === "red" ? "text-snow" : "text-ink";

  return (
    <Link ref={wrap} href={href} className={`relative inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-display font-semibold ${text}`}>
      {/* filtered layer extends 160px past the button so tendrils are not clipped */}
      <span aria-hidden className="pointer-events-none absolute -inset-[160px]" style={{ filter: "url(#goo)" }}>
        <span ref={pill} className={`absolute inset-[160px] rounded-full ${body}`} />
        {Array.from({ length: N }, (_, i) => (
          <span key={i} ref={(el) => (blobs.current[i] = el)}
            className={`absolute left-1/2 top-1/2 -ml-5 -mt-5 h-10 w-10 rounded-full ${body}`}
            style={{ transform: "scale(0)" }} />
        ))}
      </span>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Link>
  );
}
