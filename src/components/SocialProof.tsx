import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Reed",
    role: "Elite Member",
    content: "My confidence changed completely. The focus protocols alone are worth everything.",
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Marcus V.",
    role: "Athlete",
    content: "The physique transformation was fast, but the mental clarity was the real shock.",
    image: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    name: "Liam K.",
    role: "System User",
    content: "Finally built a stronger physique and a disciplined mindset. This is the real deal.",
    image: "https://i.pravatar.cc/150?u=liam"
  }
];

export function SocialProof() {
  return (
    <section id="results" className="py-24 relative">
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6">REAL EVOLUTION</h2>
          <p className="text-white/50 text-xl">Join those who dared to start their journey.</p>
        </div>
      </div>
    </section>
  );
}
