"use client";
import { motion } from "framer-motion";
import { Users, Heart, Compass, Sparkles } from "lucide-react";

const values = [
  { icon: Users, title: "Small Groups", desc: "Classes capped to keep every member seen, coached and corrected." },
  { icon: Heart, title: "Genuine Coaching", desc: "Trainers who actually know your name, your goal, and your last session." },
  { icon: Compass, title: "Purposeful Design", desc: "A calm, considered space — not a chaotic commercial gym floor." },
  { icon: Sparkles, title: "Real Progress", desc: "Weekly check-ins, measurable milestones, and honest feedback." },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-moss overflow-hidden">
      <div className="absolute inset-0 dots-bg opacity-30" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald2-500/10 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }} className="relative">
          <div className="relative h-[600px] rounded-[2rem] overflow-hidden border border-emerald2-500/30">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/photos/about.jpg)" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-ivory text-forest px-8 py-6 rounded-2xl shadow-2xl">
            <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-emerald2-700">Community Rated</div>
            <div className="display text-5xl mt-1 italic">4.5★</div>
            <div className="text-xs font-semibold uppercase text-forest/70">153 Google reviews</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }}>
          <div className="text-emerald2-400 text-xs uppercase tracking-[0.3em] font-semibold">— The Studio</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-ivory leading-[1]">
            A fitness space<br />that feels<br /><span className="emerald-gradient-text italic">different.</span>
          </h2>
          <p className="mt-8 text-ivory/75 text-lg leading-relaxed font-light">
            Levels isn&apos;t a commercial gym. It&apos;s a boutique fitness
            studio built for members who want real coaching, real attention
            and a space that actually feels good to train in.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex gap-4 p-5 rounded-2xl bg-forest/60 border border-emerald2-500/20 hover:border-emerald2-500/60 transition"
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-emerald2-500/15 border border-emerald2-500/40 flex items-center justify-center text-emerald2-400">
                  <v.icon size={20} />
                </div>
                <div>
                  <div className="display text-xl text-ivory">{v.title}</div>
                  <div className="text-sm text-ivory/60 mt-1 font-light">{v.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
