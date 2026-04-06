"use client";
import { motion } from "framer-motion";

const programs = [
  { num: "01", name: "Strength & Conditioning", desc: "Small-group coached strength work — programmed blocks, weekly progressions, real results." },
  { num: "02", name: "HIIT Circuits", desc: "High-intensity interval classes for fat loss, conditioning and that post-class glow." },
  { num: "03", name: "Personal Training", desc: "1-on-1 coaching with a studio trainer who knows your history, your limits and your goals." },
  { num: "04", name: "Transformation Coaching", desc: "8-week fully guided fat-loss or muscle-gain programs with nutrition and check-ins." },
];

export default function Services() {
  return (
    <section id="training" className="relative py-28 bg-forest overflow-hidden">
      <div className="absolute inset-0 dots-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="text-emerald2-400 text-xs uppercase tracking-[0.3em] font-semibold">— Training</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-ivory leading-[1]">
            Pick your<br /><span className="emerald-gradient-text italic">level.</span>
          </h2>
          <p className="mt-6 text-ivory/70 text-lg font-light leading-relaxed">
            Four distinct programs. Each one coached, programmed and tailored
            to where you are — and where you&apos;re going.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 gap-5">
          {programs.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative p-10 rounded-3xl bg-gradient-to-br from-moss to-forest border border-emerald2-500/20 hover:border-emerald2-500/60 transition overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-emerald2-500/10 rounded-full blur-3xl group-hover:bg-emerald2-500/25 transition" />
              <div className="relative flex items-start gap-6">
                <div className="display text-6xl text-emerald2-500/40 group-hover:text-emerald2-400 transition italic">{p.num}</div>
                <div className="flex-1 pt-2">
                  <h3 className="display text-3xl text-ivory">{p.name}</h3>
                  <p className="mt-3 text-ivory/65 leading-relaxed font-light">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
