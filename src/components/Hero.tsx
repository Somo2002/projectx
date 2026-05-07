import { motion } from "motion/react";
import { ArrowRight, Sparkles, Target, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-neon/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-bold tracking-widest uppercase mb-6"
          >
            V2.0 LIVE SYSTEM
          </motion.div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
            UPGRADE YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-neon">BODY & MIND</span> <br />
            NATURALLY
          </h1>
          
          <p className="text-white/40 text-base sm:text-lg md:text-xl max-w-sm mb-10 leading-relaxed">
            Height. Hair. Memory. Strength. Confidence. <span className="text-white italic">One single, elite transformation system.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a 
              href="https://t.me/kindsoul189" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-accent to-brand-neon rounded-2xl font-bold text-sm shadow-[0_10px_30px_rgba(251,255,0,0.2)] hover:scale-105 transition-transform text-black uppercase tracking-tight text-center"
            >
              JOIN MY CHANNEL
            </a>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm backdrop-blur-md hover:bg-white/10 transition-colors uppercase tracking-tight">
              SEE TRANSFORMATIONS
            </button>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl backdrop-blur-sm">
              <span className="text-brand-accent font-bold text-sm tracking-tight">+Focus</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></div>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl backdrop-blur-sm">
              <span className="text-brand-accent font-bold text-sm tracking-tight">+Confidence</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl backdrop-blur-sm">
              <p className="text-white font-bold text-sm tracking-tight uppercase">12+ cm growth</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {/* Main Visual Placeholder */}
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?auto=format&fit=crop&q=80&w=1000" 
              alt="Elite Transformation" 
              className="w-full h-full object-cover grayscale opacity-50 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent" />
          </div>

          {/* Floating Stat Cards */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 p-6 glass rounded-2xl border-brand-accent/30 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent">
                <Target size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Focus</p>
                <p className="text-2xl font-black">+140%</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -left-12 p-6 glass rounded-2xl border-brand-neon/30 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-neon/20 flex items-center justify-center text-brand-neon">
                <Zap size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Strength</p>
                <p className="text-2xl font-black">+85%</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-1/4 p-4 glass rounded-xl border-white/20"
          >
            <p className="text-xs font-bold text-brand-accent">Daily Growth System Active</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
