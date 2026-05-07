import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

const timelineData = [
  {
    week: "Week 1",
    title: "Biological Reset",
    description: "Optimization of circadian rhythm and neurotransmitter baseline. Immediate energy spike.",
    color: "#4DA3FF"
  },
  {
    week: "Week 2",
    title: "Cognitive Shift",
    description: "Deep focus capacity doubles. Brain fog evaporates. Workout intensity stabilizes.",
    color: "#4DA3FF"
  },
  {
    week: "Week 4",
    title: "Physical Manifestation",
    description: "Visible changes in posture and muscle density. Hair strengthening becomes apparent.",
    color: "#8B5CF6"
  },
  {
    week: "Week 8+",
    title: "The New Standard",
    description: "Habits become identity. Permanent improvements in height-maintenance and focus.",
    color: "#8B5CF6"
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="timeline" className="py-24 bg-brand-secondary/30" ref={containerRef}>
      <div className="w-full max-w-5xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-6">THE TIMELINE</h2>
          <p className="text-white/50 text-xl">Precisely what to expect on your path to evolution.</p>
        </div>

        <div className="relative mt-32 h-10 flex items-center px-4 max-w-sm md:max-w-2xl mx-auto">
          <div className="absolute w-full h-[1px] bg-white/10 left-0"></div>
          <motion.div 
            style={{ scaleX: scaleY, transformOrigin: "left" }} 
            className="absolute left-0 w-full h-[1px] bg-brand-accent shadow-[0_0_10px_rgba(251,255,0,0.6)] z-10"
          ></motion.div>
          <div className="flex w-full justify-between z-20">
            {timelineData.map((item, idx) => (
              <div key={item.week} className={`text-[9px] uppercase font-bold bg-brand-bg px-2 ${idx === 0 ? "text-brand-accent" : "text-gray-500"}`}>
                {item.week}
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {timelineData.map((item, idx) => (
            <motion.div 
              key={item.week}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl"
            >
              <h3 className="text-sm font-bold text-brand-accent mb-2">{item.week}</h3>
              <p className="font-bold text-lg mb-2">{item.title}</p>
              <p className="text-xs text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
