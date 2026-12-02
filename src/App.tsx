import React from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BoundaryFrame } from './components/BoundaryFrame';
import { MechanismsSection } from './components/MechanismsSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { PlaygroundSection } from './components/PlaygroundSection';
import { JournalSection } from './components/JournalSection';
import { ExplorationsSection } from './components/ExplorationsSection';
import { StatsSection } from './components/StatsSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export function App() {
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.25 });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-text-primary transition-colors duration-400">
        <motion.div
          aria-hidden="true"
          className="accent-gradient fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
          style={{ scaleX: scrollProgress }}
        />
        <Navbar />

        <main>
          <HeroSection />
          <StatsSection />
          <SelectedWorksSection />
          <JournalSection />
          <ExplorationsSection />
          <BoundaryFrame />
          <MechanismsSection />
          <PlaygroundSection />
        </main>

        <ContactFooterSection />
      </div>
    </MotionConfig>
  );
}

export default App;
