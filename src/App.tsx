/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { Timeline } from "./components/Timeline";
import { SocialProof } from "./components/SocialProof";
import { DailyRoutine } from "./components/DailyRoutine";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <Benefits />
        <Timeline />
        <SocialProof />
        <DailyRoutine />
        <CTASection />
      </main>
      
      <Footer />

      {/* Decorative Glows */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-brand-accent/5 blur-[150px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[50vw] h-[50vw] bg-brand-accent/5 blur-[150px] -z-10 pointer-events-none" />
    </div>
  );
}
