import { motion } from "motion/react";
import { ArrowUp, Brain, Dumbbell, Grip, Scissors } from "lucide-react";

const benefits = [
  {
    title: "Height Optimization",
    icon: <ArrowUp className="text-brand-accent" />,
    description: "Deep-dive into spinal decompression, growth hormone optimization, and vertical stretching protocols.",
    tags: ["Sleep", "Posture", "Nutrition"]
  },
  {
    title: "Hair Growth",
    icon: <Scissors className="text-brand-neon" />,
    description: "Biological scalp care protocols and nutrient-dense habits for thicker, stronger hair naturally.",
    tags: ["Micro-needling", "Oiling", "Habits"]
  },
  {
    title: "Memory & Focus",
    icon: <Brain className="text-brand-accent" />,
    description: "Biohacking your brain. Systems for deep focus, enhanced cognitive retention, and mental flow states.",
    tags: ["Nootropics", "Meditation", "Clarity"]
  },
  {
    title: "Skinny to Muscular",
    icon: <Dumbbell className="text-brand-neon" />,
    description: "Functional strength meets aesthetic mass. Calisthenics and progressive overload for a powerful frame.",
    tags: ["Hypertrophy", "Recovery", "Strength"]
  },
  {
    title: "Forearm/Wrist",
    icon: <Grip className="text-brand-accent" />,
    description: "Specific training for bone density and grip strength. Build the thick, powerful wrists of a warrior.",
    tags: ["Tendon Health", "Grip", "Workouts"]
  }
];

export function Benefits() {
  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6">THE FIVE PILLARS</h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto">
            Our system targets the high-impact areas that define 
            physical presence and mental dominance.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col space-y-4 group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent to-brand-neon flex items-center justify-center text-xl text-white shadow-lg">
                {idx === 0 ? "📏" : idx === 1 ? "💇‍♂️" : idx === 2 ? "⚡" : idx === 3 ? "💪" : "✊"}
              </div>
              
              <h3 className="text-xl font-bold">{benefit.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {benefit.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {benefit.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 text-white/30 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center p-8 rounded-3xl bg-brand-secondary border border-white/5 text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-brand-neon/10 opacity-50 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-xl font-bold mb-4 relative z-10">Access All Protocols</h3>
            <p className="text-sm text-gray-400 mb-8 relative z-10">Join the elite membership tier today.</p>
            <a 
              href="https://t.me/kindsoul189"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-accent text-black py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white transition-all relative z-10 text-center"
            >
              JOIN MEMBERSHIP
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
