"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { ArrowRight } from "lucide-react";

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isLoading, loadedImages } = useImagePreloader("/sequence-5/", 240, "ezgif-frame-", 3, "jpg");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 239]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!canvasRef.current || loadedImages.length === 0) return;
    const context = canvasRef.current.getContext("2d");
    if (!context) return;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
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
      const dpr = window.devicePixelRatio || 1;
      canvasRef.current.width = window.innerWidth * dpr;
      canvasRef.current.height = window.innerHeight * dpr;
      if (loadedImages.length > 0) {
        const index = Math.round(frameIndex.get());
        const image = loadedImages[index] || loadedImages[0];
        const context = canvasRef.current.getContext("2d");
        if (context && image) {
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = "high";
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
    <section ref={containerRef} className="relative h-[250vh] bg-[#050505] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#050505]">
            <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}

        <motion.div style={{ opacity: textOpacity }} className="absolute inset-0 z-30 pointer-events-none">

          {/* ── TOP-LEFT: large headline ── */}
          <div className="absolute top-[18%] left-[6%]">
            <h1 className="text-[clamp(3rem,9vw,9rem)] font-semibold leading-[0.88] text-white tracking-tighter mix-blend-difference">
              We are<br />design
            </h1>
          </div>

          {/* ── BOTTOM-LEFT: tagline + body ── */}
          <div className="absolute bottom-[14%] left-[6%] max-w-[300px]">
            <p className="text-2xl font-medium leading-snug text-white mb-4">
              Your home,<br />beautifully organised
            </p>
            <div className="w-8 h-px bg-white mb-4" />
            <p className="text-[11px] font-medium leading-relaxed tracking-wide text-white/80">
              Every piece is crafted around your lifestyle, space, and aspirations — so your home feels exactly as it should, while we handle every detail.
            </p>
          </div>

          {/* ── RIGHT: large headline ── */}
          <div className="absolute top-[42%] right-[5%] text-right">
            <h1 className="text-[clamp(3rem,9vw,9rem)] font-semibold leading-[0.88] text-white tracking-tighter mix-blend-difference">
              We are<br />Closets
            </h1>
          </div>

          {/* ── BOTTOM-RIGHT: scroll hint ── */}
          <div className="absolute bottom-[14%] right-[6%] w-[320px]">
            <div className="w-full h-px bg-white/40 mb-5" />
            <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.2em] text-white uppercase">
              <span>↓ SCROLL DOWN</span>
              <span>TO EXPLORE THE COLLECTION</span>
            </div>
          </div>

          {/* ── CENTRE BOTTOM: CTA ── */}
          <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 flex gap-2 pointer-events-auto">
            <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/90 transition-colors">
              Explore Collection
            </button>
            <button className="bg-white text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/90 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
