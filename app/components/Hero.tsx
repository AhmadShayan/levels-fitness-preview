"use client";
import { motion } from "framer-motion";
import { Star, ArrowRight, MapPin, Leaf } from "lucide-react";
import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-forest">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/photos/hero.jpg)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-forest/50" />
        <div className="absolute inset-0 dots-bg opacity-50" />
      </div>

      {/* Floating organic shapes */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-emerald2-500/15 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 left-20 w-64 h-64 bg-emerald2-400/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center pt-32 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="inline-flex items-center gap-2 px-5 py-2 border border-emerald2-500/40 bg-emerald2-500/5 backdrop-blur-sm w-fit rounded-full">
          <Leaf size={14} className="text-emerald2-400" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-emerald2-300">Johar Town · Lahore · Boutique Studio</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="display mt-8 text-[4rem] sm:text-[6rem] lg:text-[9rem] text-ivory max-w-5xl leading-[0.95]">
          Rise<br />to the next<br /><span className="emerald-gradient-text italic">level.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-8 text-ivory/80 text-lg sm:text-xl max-w-xl leading-relaxed font-light">
          A boutique fitness studio in the heart of Johar Town — where small
          classes, expert coaching and a calm, considered space help you train
          with purpose.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="group inline-flex items-center gap-3 bg-emerald2-500 hover:bg-emerald2-400 text-forest px-8 py-5 rounded-full font-bold uppercase tracking-[0.15em] text-sm transition">
            Book a Trial Session
            <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
          </a>
          <a href="#training" className="inline-flex items-center gap-2 border border-emerald2-500/50 hover:border-emerald2-400 text-ivory px-8 py-5 rounded-full font-semibold uppercase tracking-[0.15em] text-sm transition">
            Explore Studio
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-16 flex flex-wrap items-center gap-10 border-t border-emerald2-500/20 pt-8">
          <Stat icon={<Star className="fill-emerald2-400 text-emerald2-400" size={18} />} value={`${business.rating}★`} label={`${business.reviewCount} members`} />
          <div className="h-12 w-px bg-emerald2-500/30" />
          <Stat icon={<Leaf className="text-emerald2-400" size={18} />} value="Boutique" label="Small group classes" />
          <div className="h-12 w-px bg-emerald2-500/30 hidden md:block" />
          <Stat icon={<MapPin className="text-emerald2-400" size={18} />} value="Johar Town" label="Studio location" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">{icon}</div>
      <div className="display text-3xl text-ivory">{value}</div>
      <div className="text-xs text-ivory/60 mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}
