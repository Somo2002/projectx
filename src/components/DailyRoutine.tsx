import { motion } from "motion/react";
import { CheckCircle2, Sun, Moon, Zap, Utensils, BookOpen } from "lucide-react";

const habits = [
  { icon: <Sun size={18} />, label: "Morning Sunlight", duration: "10m", status: "complete" },
  { icon: <BookOpen size={18} />, label: "Brain Exercises", duration: "15m", status: "active" },
  { icon: <Zap size={18} />, label: "Intensity Session", duration: "45m", status: "pending" },
  { icon: <Utensils size={18} />, label: "Protein Load", duration: "Meal 1", status: "pending" },
  { icon: <Moon size={18} />, label: "Deep Decompression", duration: "15m", status: "pending" },
];

export function DailyRoutine() {
  return (
    <section id="routine" className="py-24 bg-brand-secondary/30 relative">
      <div className="w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">YOUR DAILY <br/> <span className="text-brand-accent">BLUEPRINT</span></h2>
          <p className="text-white/60 text-xl mb-10 leading-relaxed">
            The transformation isn't a one-time event—it's a system. Our dashboard tracks the high-performance habits that lead to elite results.
          </p>
          
          <ul className="space-y-4">
            {["Science-backed protocols", "Real-time habit tracking", "Community accountability", "Monthly objective reviews"].map(item => (
              <li key={item} className="flex items-center gap-3 font-bold">
                <CheckCircle2 size={24} className="text-brand-neon" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
        >
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">System Dashboard</h4>
            <div className="text-[10px] font-mono text-brand-accent">STREAK: 14 DAYS</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map((h, i) => (
              <div key={h.label} className="space-y-3">
                <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{h.label}</div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: h.status === "complete" ? "100%" : h.status === "active" ? "65%" : "0%" }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-brand-accent shadow-[0_0_8px_rgba(251,255,0,0.4)]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-brand-secondary border border-white/5 rounded-2xl flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-secondary bg-gray-700"></div>
              ))}
            </div>
            <div className="flex-1">
              <p className="text-sm italic text-gray-300">"The routines changed my physical presence in weeks."</p>
              <div className="flex mt-1">
                <span className="text-brand-accent text-xs">★★★★★</span>
                <span className="ml-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">Verified Member</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
