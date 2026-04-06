import { Leaf } from "lucide-react";
import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-forest border-t border-emerald2-500/20 py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald2-400 to-emerald2-700 flex items-center justify-center">
                <Leaf size={20} className="text-ivory" />
              </div>
              <div className="display text-2xl text-ivory italic">Levels</div>
            </div>
            <p className="mt-5 text-ivory/55 text-sm leading-relaxed font-light">
              A boutique fitness studio in Johar Town. Small groups, expert
              coaching, genuine progress.
            </p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-emerald2-400 font-semibold">Explore</div>
            <ul className="mt-5 space-y-2 text-sm text-ivory/65 font-light">
              <li><a href="#about" className="hover:text-emerald2-400 transition">Studio</a></li>
              <li><a href="#training" className="hover:text-emerald2-400 transition">Training</a></li>
              <li><a href="#gallery" className="hover:text-emerald2-400 transition">Space</a></li>
              <li><a href="#reviews" className="hover:text-emerald2-400 transition">Members</a></li>
              <li><a href="#contact" className="hover:text-emerald2-400 transition">Visit</a></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-emerald2-400 font-semibold">Visit</div>
            <div className="mt-5 text-sm text-ivory/65 leading-relaxed font-light">{business.address}</div>
            <a href={`tel:${business.phoneIntl}`} className="mt-4 inline-block display text-2xl emerald-gradient-text italic hover:opacity-80 transition">
              {business.phone}
            </a>
            <div className="mt-2 text-xs text-ivory/50">{business.hoursSummary}</div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-emerald2-500/20 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory/40">
          <div>© {new Date().getFullYear()} {business.name}. All rights reserved.</div>
          <div className="uppercase tracking-wider">Preview site · crafted by Ahmasoft</div>
        </div>
      </div>
    </footer>
  );
}
