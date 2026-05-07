import { motion } from "motion/react";
import { Youtube, Users, ShieldCheck, Globe } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/10 blur-[150px] rounded-full" />
      
      <div className="w-full max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-block px-4 py-2 rounded-full glass border-brand-accent/30 text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">
            The Elite Circle is Open
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
            START YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-neon">TRANSFORMATION</span> <br />
            TODAY
          </h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto mb-12">
            Join thousands of individuals already using our biological and 
            neurological blueprint to evolve beyond their current limits.
          </p>

          <div className="flex flex-col items-center gap-6">
            <motion.a 
              href="https://t.me/kindsoul189"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-accent px-12 py-6 rounded-[2rem] font-black text-2xl flex items-center gap-4 shadow-[0_20px_50px_rgba(251,255,0,0.3)] text-black uppercase tracking-tight"
            >
              JOIN
              <Youtube size={32} />
            </motion.a>
            <div className="flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mt-8">
              <span className="flex items-center gap-2"><Users size={14}/> 12K+ ACTIVE MEMBERS</span>
              <span className="flex items-center gap-2"><ShieldCheck size={14}/> VERIFIED PROTOCOLS</span>
              <span className="flex items-center gap-2"><Globe size={14}/> GLOBAL COMMUNITY</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
