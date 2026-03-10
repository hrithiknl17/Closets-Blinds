"use client";

import { useEffect, useRef, useState } from "react";

const MARQUEE_ITEMS = [
  "UNITED KINGDOM", "UNITED ARAB EMIRATES", "UNITED STATES", "JAPAN",
  "FRANCE", "AUSTRALIA", "GERMANY", "ITALY", "CANADA", "NETHERLANDS",
  "SWITZERLAND", "SWEDEN", "NORWAY", "SINGAPORE", "SOUTH KOREA",
  "SPAIN", "PORTUGAL", "AUSTRIA", "BELGIUM", "DENMARK",
];

const ROUTES = [
  { from: "Dubai", to: "London",   time: "4–6 days" },
  { from: "Dubai", to: "New York", time: "6–8 days" },
  { from: "Dubai", to: "Tokyo",    time: "7–9 days" },
  { from: "Dubai", to: "Sydney",   time: "8–10 days" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

export default function Globe() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const countries = useCountUp(60, 1800, visible);
  const homes    = useCountUp(15000, 2200, visible);
  const rating   = useCountUp(49, 1600, visible);   // we'll divide by 10 to show 4.9

  return (
    <footer ref={sectionRef} className="relative w-full bg-[#0a0806] overflow-hidden">

      {/* ════════════════════════════════
          LAYER 0 – GIANT WORDMARK
      ════════════════════════════════ */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-black text-white leading-none tracking-tighter"
          style={{ fontSize: "clamp(9rem,32vw,34rem)", opacity: 0.04, whiteSpace: "nowrap" }}
        >
          GLOBAL
        </span>
      </div>

      {/* ════════════════════════════════
          LAYER 1 – GLOBE VIDEO
      ════════════════════════════════ */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-[1] w-[600px] md:w-[820px] aspect-square pointer-events-none">
        {/* outer soft glow ring */}
        <div className="absolute inset-0 rounded-full"
          style={{ boxShadow: "0 0 120px 40px rgba(255,255,255,0.03)" }} />
        <video
          src="/globe-loop.mp4"
          autoPlay loop muted playsInline
          className="w-full h-full object-cover rounded-full opacity-55"
          style={{
            maskImage: "radial-gradient(circle at 50% 50%, black 45%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 45%, transparent 72%)",
          }}
        />
      </div>



      {/* ════════════════════════════════
          LAYER 3 – MAIN CONTENT GRID
      ════════════════════════════════ */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-0 px-10 md:px-16 pt-20 pb-0"
        style={{ minHeight: "85vh" }}>

        {/* ── Column A: Brand Mission ── */}
        <div className="flex flex-col justify-between py-12 pr-10 border-r border-white/8">
          <div>
            <p className="text-[9px] font-bold tracking-[0.3em] text-white/25 uppercase mb-8">
              Global Reach
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold text-white leading-[1.1] tracking-tight mb-8">
              Crafted<br />in Dubai.<br />Loved<br />worldwide.
            </h2>
            <p className="text-xs leading-relaxed text-white/40 max-w-[240px]">
              Every piece ships from our workshops to your door — fully insured, white-glove installed, and backed by a lifetime guarantee.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-6 mt-12">
            {[
              { value: `${countries}+`, label: "Countries Delivered" },
              { value: homes.toLocaleString() + "+", label: "Homes Transformed" },
              { value: (rating / 10).toFixed(1) + " ★", label: "Customer Rating" },
            ].map(({ value, label }) => (
              <div key={label} className="border-t border-white/8 pt-5">
                <p className="text-3xl font-bold text-white tracking-tighter">{value}</p>
                <p className="text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Column B: Centre — empty (globe lives here) ── */}
        <div className="hidden md:block" />

        {/* ── Column C: Shipping Routes + CTA ── */}
        <div className="flex flex-col justify-between py-12 pl-10 border-l border-white/8">
          <div>
            <p className="text-[9px] font-bold tracking-[0.3em] text-white/25 uppercase mb-8">
              Delivery Routes
            </p>
            <div className="flex flex-col gap-0">
              {ROUTES.map(({ from, to, time }, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-4 border-b border-white/8 group cursor-default"
                >
                  <div className="flex items-center gap-3">
                    {/* animated dot */}
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white/70 transition-colors duration-300" />
                    <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors duration-300">
                      {from} <span className="text-white/20 mx-1">→</span> {to}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-white/25 group-hover:text-white/50 transition-colors duration-300 uppercase">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quote + CTA */}
          <div className="mt-12">
            <blockquote className="text-xs italic text-white/30 leading-relaxed mb-8 max-w-[260px]">
              "The wardrobe arrived perfectly packed, installed within 2 hours, and looked exactly as designed."
              <br /><span className="not-italic font-bold mt-2 block text-white/20">— Emma R., London</span>
            </blockquote>

            <button className="w-full group flex items-center justify-between border border-white/20 px-6 py-4 text-white hover:bg-white hover:text-black transition-all duration-500">
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Book a Design Consultation</span>
              <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          LAYER 4 – COUNTRY MARQUEE STRIP
      ════════════════════════════════ */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/8 mt-0">
        <div
          className="flex gap-12 py-5 text-[9px] font-bold tracking-[0.25em] text-white/20 uppercase whitespace-nowrap"
          style={{
            animation: "marquee 30s linear infinite",
            width: "max-content",
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <span className="text-white/10">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          LAYER 5 – FOOTER BAR
      ════════════════════════════════ */}
      <div className="relative z-10 flex items-center justify-between px-10 md:px-16 py-6 border-t border-white/8">
        <p className="text-[10px] text-white/20 tracking-widest uppercase">© 2025 Closets. All rights reserved.</p>
        <p className="text-[10px] font-bold tracking-[0.2em] text-white/20 uppercase">info@closets.com</p>
      </div>

      {/* ── Marquee keyframe ── */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </footer>
  );
}
