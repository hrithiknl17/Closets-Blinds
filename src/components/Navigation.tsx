"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 md:px-12 py-6 transition-all duration-500",
        scrolled ? "bg-[#050505]/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent mix-blend-difference"
      )}
    >
      <nav className="hidden md:flex gap-8 text-sm font-semibold tracking-widest text-text-primary">
        <a href="#about" className="hover:text-white/80 transition-colors duration-300">About</a>
        <a href="#collection" className="hover:text-white/80 transition-colors duration-300">Collection</a>
        <a href="#craftsmanship" className="hover:text-white/80 transition-colors duration-300">Craftsmanship</a>
        <a href="#showroom" className="hover:text-white/80 transition-colors duration-300">Showrooms</a>
      </nav>

      <div className="font-light text-white text-2xl z-10 tracking-widest">
        Closets
      </div>

      <div className="hidden md:flex gap-8 text-sm font-semibold tracking-widest text-text-primary">
        <a href="tel:+971544325050" className="hover:text-white/80 transition-colors duration-300">+971 54 432 5050</a>
        <a href="mailto:info@closets.com" className="hover:text-white/80 transition-colors duration-300">info@closets.com</a>
      </div>

      <div className="md:hidden flex flex-col gap-1.5 cursor-pointer z-[110]">
        <div className="w-6 h-[1px] bg-white"></div>
        <div className="w-6 h-[1px] bg-white"></div>
      </div>
    </header>
  );
}
