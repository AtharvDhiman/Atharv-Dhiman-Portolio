import React from 'react';
import { motion } from 'framer-motion';

interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    value: '0.989',
    label: 'FinRisk F1 score',
    sublabel: 'Gradient Boosting, 98–99% per-class precision',
  },
  {
    value: '99.06%',
    label: 'PlantGuard Accuracy',
    sublabel: 'EfficientNet-B0 on 17,572 held-out images, 38 classes',
  },
  {
    value: '91.6%',
    label: 'RetainAI Accuracy',
    sublabel: 'Employee flight risk forecasting runtime',
  },
];

export const StatsSection: React.FC = () => {
  return (
    <section id="impact" aria-label="Model results" className="border-y border-stroke bg-tint">
      <dl className="editorial-wrap grid divide-y divide-stroke sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="grid grid-cols-[6rem_1fr] items-center gap-x-3 py-5 sm:grid-cols-1 sm:gap-1 sm:px-5 sm:py-6 lg:grid-cols-[auto_1fr] lg:gap-x-4"
          >
            <dt className="col-start-2 row-start-1 self-end text-sm font-semibold sm:col-start-1 sm:row-start-2 lg:col-start-2 lg:row-start-1">
              {stat.label}
            </dt>
            <dd className="col-start-1 row-span-2 row-start-1 font-display text-4xl leading-none text-accent sm:row-span-1 lg:row-span-2 lg:text-5xl">
              {stat.value}
            </dd>
            <dd className="col-start-2 row-start-2 text-xs leading-relaxed text-muted sm:col-start-1 sm:row-start-3 lg:col-start-2 lg:row-start-2">
              {stat.sublabel}
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
};
