import React from 'react';
import { motion } from 'framer-motion';
import { HeroSim } from './HeroSim';

export function BoundaryFrame() {
  return (
    <section id="boundary" aria-labelledby="boundary-heading" className="border-t border-stroke bg-surface py-16 md:py-24">
      <div className="editorial-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="mb-7 grid items-end gap-3 md:grid-cols-[1fr_auto] md:gap-8"
        >
          <h2 id="boundary-heading" className="font-display text-5xl leading-none text-text-primary sm:text-6xl">
            Watch a model <em className="text-accent">train</em>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Drag applicants or hold to add a new cohort. Freeze the model to see how its accuracy changes as the data drifts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.12 }}
          className="paper-card overflow-hidden rounded-2xl border border-stroke bg-bg"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stroke bg-tint px-4 py-3 text-xs sm:px-5">
            <span className="flex items-center gap-2 font-semibold text-accent">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent motion-safe:animate-pulse" />
              Live training
            </span>
            <span className="text-muted">Credit risk classifier</span>
          </div>
          <div className="relative aspect-[4/3] w-full max-h-[64svh] sm:aspect-[2/1]">
            <HeroSim framed />
          </div>
        </motion.div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          This experiment uses simulated applicants and runs a 2–16–16–1 neural network in your browser.
        </p>
      </div>
    </section>
  );
}

