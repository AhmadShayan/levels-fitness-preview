"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { business } from "../data";

const links = [
  { href: "#about", label: "Studio" },
  { href: "#training", label: "Training" },
  { href: "#gallery", label: "Space" },
  { href: "#reviews", label: "Members" },
  { href: "#contact", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <motion.header initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-forest/90 backdrop-blur-xl border-b border-emerald2-500/20" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-5">
        <a href="#top" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald2-400 to-emerald2-700 flex items-center justify-center">
            <Leaf size={20} className="text-ivory" strokeWidth={2} />
          </div>
          <div className="leading-none">
            <div className="display text-2xl text-ivory tracking-tight italic">Levels</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-emerald2-400 mt-1 font-semibold">
              Fitness Studio · Johar Town
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-xs uppercase tracking-[0.2em] font-medium text-ivory/75 hover:text-emerald2-400 transition">
              {l.label}
            </a>
          ))}
          <a href={`tel:${business.phoneIntl}`} className="bg-emerald2-500 hover:bg-emerald2-400 text-forest px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition">
            Book Trial
          </a>
        </nav>

        <button className="md:hidden text-ivory p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="md:hidden bg-moss border-t border-emerald2-500/30 overflow-hidden">
          <div className="flex flex-col px-6 py-6 gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-ivory font-medium uppercase tracking-[0.15em] text-sm border-b border-emerald2-500/20">
                {l.label}
              </a>
            ))}
            <a href={`tel:${business.phoneIntl}`} className="bg-emerald2-500 text-forest text-center py-4 rounded-full font-bold uppercase tracking-[0.15em] mt-3">
              Call {business.phone}
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
