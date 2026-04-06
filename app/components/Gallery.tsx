"use client";
import { motion } from "framer-motion";

const shots = [
  { src: "/photos/shot-1.jpg", label: "Main Studio" },
  { src: "/photos/zone-1.jpg", label: "Strength" },
  { src: "/photos/zone-2.jpg", label: "Group Floor" },
  { src: "/photos/shot-2.jpg", label: "Sessions" },
  { src: "/photos/zone-3.jpg", label: "Conditioning" },
  { src: "/photos/zone-4.jpg", label: "Coaching" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-28 bg-moss overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center max-w-2xl mx-auto">
          <div className="text-emerald2-400 text-xs uppercase tracking-[0.3em] font-semibold">— Inside Levels</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-ivory">
            Step<br /><span className="emerald-gradient-text italic">inside.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
          {shots.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative rounded-2xl overflow-hidden border border-emerald2-500/20 ${
                i === 0 ? "md:col-span-2 md:row-span-2 h-[400px] md:h-[620px]" : "h-[300px]"
              }`}
            >
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${s.src})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="display text-2xl text-ivory italic">{s.label}</div>
                <div className="mt-2 h-px w-12 bg-emerald2-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
