"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { business } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 bg-moss overflow-hidden">
      <div className="absolute inset-0 dots-bg opacity-30" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald2-500/10 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center max-w-3xl mx-auto">
          <div className="text-emerald2-400 text-xs uppercase tracking-[0.3em] font-semibold">— Visit the Studio</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-ivory leading-[1]">
            Come train<br /><span className="emerald-gradient-text italic">with us.</span>
          </h2>
          <p className="mt-6 text-ivory/70 text-lg leading-relaxed font-light">
            Book a free trial session, tour the studio, and meet the coaches.
            No pressure — just come train.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-8 lg:p-10 rounded-3xl bg-forest border border-emerald2-500/30">
            <div className="display text-3xl text-ivory italic">Get in touch</div>
            <div className="mt-8 space-y-6">
              <InfoRow icon={<Phone size={18} />} label="Call" value={business.phone} />
              <InfoRow icon={<MapPin size={18} />} label="Studio" value={business.address} />
              <InfoRow icon={<Clock size={18} />} label="Hours" value={business.hoursSummary} />
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-3">
              <a href={`tel:${business.phoneIntl}`} className="group inline-flex items-center justify-center gap-2 bg-emerald2-500 hover:bg-emerald2-400 text-forest px-6 py-4 rounded-full font-bold uppercase tracking-[0.15em] text-xs transition">
                <Phone size={16} /> Call now <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
              </a>
              <a href={`https://wa.me/${business.phoneIntl}?text=${encodeURIComponent("Assalamualaikum! I'd like to book a trial session at Levels Fitness Studio.")}`} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 border border-emerald2-500/60 hover:border-emerald2-400 text-ivory hover:bg-emerald2-500/5 px-6 py-4 rounded-full font-semibold uppercase tracking-[0.15em] text-xs transition">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative rounded-3xl border border-emerald2-500/30 overflow-hidden min-h-[420px]">
            <iframe src={`https://www.google.com/maps?q=${encodeURIComponent(business.googleMapsQuery)}&output=embed`} className="w-full h-full min-h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald2-500/15 border border-emerald2-500/40 flex items-center justify-center text-emerald2-400">
        {icon}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-emerald2-400 font-semibold">{label}</div>
        <div className="mt-1 text-ivory/85 font-light">{value}</div>
      </div>
    </div>
  );
}
