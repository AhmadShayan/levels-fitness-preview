"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { initial: "S", text: "Genuinely the best fitness space I've trained at in Lahore. Small classes, excellent coaches, and a calm environment that keeps you coming back.", name: "A member", note: "Strength & conditioning" },
  { initial: "A", text: "I joined Levels for their 8-week transformation — lost 7kg, got stronger, and actually enjoyed the process. The coaches make the difference.", name: "A transformation client", note: "Transformation coaching" },
  { initial: "R", text: "If you want a gym that feels considered rather than chaotic, this is it. Every session feels programmed with intention.", name: "A regular", note: "Personal training" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-forest overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald2-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-emerald2-400 text-xs uppercase tracking-[0.3em] font-semibold">— Members Speak</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-ivory">
            153 members.<br /><span className="emerald-gradient-text italic">4.5 stars.</span>
          </h2>
          <div className="mt-5 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} className="fill-emerald2-400 text-emerald2-400" />
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-moss border border-emerald2-500/30"
            >
              <Quote className="absolute top-6 right-6 text-emerald2-500/30" size={40} />
              <p className="text-ivory/85 leading-relaxed italic font-light">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-6 pt-6 border-t border-emerald2-500/20 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald2-400 to-emerald2-700 text-forest font-bold text-xl flex items-center justify-center">
                  {r.initial}
                </div>
                <div>
                  <div className="display text-ivory text-lg italic">{r.name}</div>
                  <div className="text-xs text-emerald2-400 uppercase tracking-wider font-semibold">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-ivory/40 uppercase tracking-wider">
          Based on 153 Google reviews at 4.5 out of 5 stars.
        </p>
      </div>
    </section>
  );
}
