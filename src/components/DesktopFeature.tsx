import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function DesktopFeature() {
  return (
    <section
      className={`${poppins.variable} relative w-full min-h-screen overflow-hidden`}
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      {/* ── Full-bleed background image ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/desktop2.jpg"
        alt="Closets Signature Wardrobe"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* ── Gradient overlays ──
           Left solid → transparent: covers text area fully
           Bottom fade: grounds the section
      ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              to right,
              #e8e1d6 0%,
              #e8e1d6 28%,
              rgba(232,225,214,0.92) 38%,
              rgba(232,225,214,0.70) 48%,
              rgba(232,225,214,0.30) 62%,
              transparent 78%
            )
          `,
        }}
      />
      {/* bottom scrim so footer doesn't clash */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#e8e1d6]/60 to-transparent" />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col justify-center h-full min-h-screen px-12 md:px-20 py-28 max-w-lg">

        {/* Eyebrow */}
        <p className="text-[9px] font-semibold tracking-[0.3em] text-[#7a6f62] uppercase mb-8">
          Signature Collection
        </p>

        {/* Headline */}
        <h2 className="text-4xl md:text-[3.25rem] font-semibold text-[#1a1512] leading-[1.12] tracking-tight mb-7">
          Where every<br />detail is<br />intentional.
        </h2>

        {/* Body */}
        <p className="text-sm font-light text-[#4a4039] leading-relaxed mb-12 max-w-[300px]">
          Our signature wardrobe series blends Italian hardware with hand-selected solid oak — designed to last decades, not seasons.
        </p>

        {/* Feature list */}
        <ul className="flex flex-col gap-0 mb-14">
          {[
            { title: "Solid Oak Frame",      desc: "Sustainably sourced, kiln-dried for stability." },
            { title: "Soft-Close Mechanism", desc: "German-engineered hinges on every door." },
            { title: "Custom Interior Fit",  desc: "100+ internal configurations to match your life." },
          ].map(({ title, desc }) => (
            <li key={title} className="flex items-start gap-4 border-t border-[#c8bfb4] pt-5 pb-5">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-[#8a7f72] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#1a1512]">{title}</p>
                <p className="text-xs font-light text-[#7a6f62] mt-0.5">{desc}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-5">
          <button className="px-7 py-3.5 bg-[#1a1512] text-white text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#3a302a] transition-colors duration-300">
            Explore the Range
          </button>
          <button className="text-[10px] font-semibold text-[#7a6f62] tracking-[0.18em] uppercase hover:text-[#1a1512] transition-colors duration-300">
            View Lookbook →
          </button>
        </div>
      </div>
    </section>
  );
}
