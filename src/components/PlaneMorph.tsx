"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { ArrowRight } from "lucide-react";

export default function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isLoading, loadedImages } = useImagePreloader("/sequence-3/", 120, "ezgif-frame-", 3, "jpg");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 119]);
  const contentOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.4, 0.6], [40, 0]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!canvasRef.current || loadedImages.length === 0) return;
    const context = canvasRef.current.getContext("2d");
    if (!context) return;
    const index = Math.round(latest);
    const image = loadedImages[index];
    if (image) {
      requestAnimationFrame(() => {
        const canvas = canvasRef.current!;
        const cRatio = canvas.width / canvas.height;
        const iRatio = image.width / image.height;
        let rW, rH, xO, yO;
        if (iRatio > cRatio) { rW = canvas.height * iRatio; rH = canvas.height; xO = (canvas.width - rW) / 2; yO = 0; }
        else { rW = canvas.width; rH = canvas.width / iRatio; xO = 0; yO = (canvas.height - rH) / 2; }
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, xO, yO, rW, rH);
      });
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      if (loadedImages.length > 0) {
        const index = Math.round(frameIndex.get());
        const image = loadedImages[index] || loadedImages[0];
        const context = canvasRef.current.getContext("2d");
        if (context && image) {
          const canvas = canvasRef.current;
          const cRatio = canvas.width / canvas.height;
          const iRatio = image.width / image.height;
          let rW, rH, xO, yO;
          if (iRatio > cRatio) { rW = canvas.height * iRatio; rH = canvas.height; xO = (canvas.width - rW) / 2; yO = 0; }
          else { rW = canvas.width; rH = canvas.width / iRatio; xO = 0; yO = (canvas.height - rH) / 2; }
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, xO, yO, rW, rH);
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loadedImages, frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#C1BDB5] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 mix-blend-multiply opacity-80" />

        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#C1BDB5]">
            <div className="w-8 h-8 border-2 border-black/20 border-t-black rounded-full animate-spin" />
          </div>
        )}

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-between px-10 md:px-16 pt-24 pb-14"
        >
          {/* ── TOP ROW ── */}
          <div className="flex justify-between items-start">

            {/* Left: brand + product name */}
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-black/50 uppercase mb-1">Closets</p>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tighter text-black/80 leading-none">
                NEXUS
              </h1>
            </div>

            {/* Right: product subtitle + label + description */}
            <div className="max-w-[280px] text-right">
              <h2 className="text-3xl md:text-4xl font-medium leading-tight text-black mb-10">
                Bespoke<br />Walk-In Wardrobe
              </h2>
              <p className="text-[10px] font-bold tracking-[0.18em] text-black/40 uppercase mb-4 text-left">
                TAILORED TO YOUR LIVING SPACE
              </p>
              <p className="text-sm leading-relaxed text-black/70 text-left">
                A true space-transforming piece — it brings order and elegance to any room, and with our modular system, it can be configured to fit even the most unique floorplans.
              </p>
            </div>
          </div>

          {/* ── BOTTOM ROW: specs grid ── */}
          <div>
            <div className="w-full h-px bg-black/15 mb-7" />
            <div className="grid grid-cols-3 md:grid-cols-6 gap-y-6 gap-x-8">
              {[
                { label: "WARDROBE WIDTH",    value: "2,400 MM" },
                { label: "MATERIAL",          value: "Solid Oak" },
                { label: "STORAGE",           value: "80 Garments + 4 Drawers" },
                { label: "FINISH OPTIONS",    value: "12 Colours" },
                { label: "SHELF DEPTH",       value: "580 MM" },
                { label: "DELIVERY",          value: "White Glove" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[9px] font-bold tracking-[0.18em] text-black/40 uppercase mb-1">{label}</p>
                  <p className="text-sm font-bold text-black/80">{value}</p>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-black/15 my-6" />

            {/* Dimensions row */}
            <div className="flex items-center justify-between">
              <div className="flex gap-12 text-xs font-bold tracking-widest text-black/60 uppercase">
                <span>Height: 2,200 mm</span>
                <span>Depth: 620 mm</span>
                <span>Door: Sliding</span>
              </div>

              {/* CTA */}
              <div className="flex gap-2 pointer-events-auto">
                <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/90 transition-colors shadow-md">
                  Configure Yours
                </button>
                <button className="bg-white text-black w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/90 transition-colors shadow-md">
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
