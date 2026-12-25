import { motion, useReducedMotion } from 'framer-motion';

interface SkillItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
}

const SKILL_GROUPS: SkillItem[] = [
  {
    title: 'Data preparation and analysis',
    category: 'Languages & Tools',
    description: 'I use Python and SQL to prepare data for modelling. For FinRisk, I checked 61 credit bureau features and removed 19 redundant ones.',
    tags: ['Python', 'SQL', 'Git', 'pandas', 'NumPy'],
  },
  {
    title: 'Risk prediction and image classification',
    category: 'Machine Learning',
    description: 'I compared classifiers for credit risk, trained a CNN with attention for PlantGuard AI and tracked customer lifetime value experiments in MLflow.',
    tags: ['scikit-learn', 'PyTorch', 'MLflow', 'CNN with attention', 'Random Forest', 'Gradient Boosting'],
  },
  {
    title: 'Credit risk reporting',
    category: 'Data & BI',
    description: 'I built a star-schema export for Power BI to analyse loan eligibility and risk tiers across 45,160 eligible applicants.',
    tags: ['Power BI'],
  },
  {
    title: 'Model serving and web apps',
    category: 'Deployment',
    description: 'I used Flask for real-time and batch scoring, Streamlit for customer analytics and ONNX Runtime for plant disease detection.',
    tags: ['Flask', 'Streamlit', 'ONNX Runtime'],
  },
];

export function ExplorationsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-stroke bg-tint py-16 md:py-24">
      <div className="editorial-wrap grid gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)] lg:gap-14">
        <div>
          <h2 id="skills-title" className="font-display text-5xl leading-none tracking-tight text-text-primary md:text-6xl">
            Technical <em className="text-accent">skills</em>
          </h2>
          <a
            href="https://github.com/AtharvDhiman"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/35 underline-offset-4 hover:decoration-accent"
          >
            Browse GitHub repositories <span aria-hidden="true">↗</span>
          </a>
        </div>

        <ul role="list" className="grid items-start gap-3 sm:grid-cols-2">
          {SKILL_GROUPS.map((skill, index) => (
            <motion.li
              key={skill.category}
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: (index % 2) * 0.07, ease: 'easeOut' }}
            >
              <details className="group rounded-2xl border border-stroke bg-surface transition-colors open:border-accent/45 hover:border-accent/45">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 rounded-2xl p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-accent">{skill.category}</span>
                    <span className="mt-1 block text-base font-semibold leading-snug text-text-primary">{skill.title}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {skill.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded bg-tint px-2 py-0.5 text-xs text-muted">{tag}</span>
                      ))}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-stroke text-accent group-open:border-accent/35 group-open:bg-tint"
                  >
                    <span className="h-px w-2.5 bg-current" />
                    <span className="absolute h-2.5 w-px bg-current group-open:hidden" />
                  </span>
                </summary>
                <div className="space-y-3 border-t border-stroke px-4 py-4 sm:px-5">
                  <p className="text-sm leading-relaxed text-muted">{skill.description}</p>
                  {skill.tags.length > 3 && (
                    <ul role="list" className="flex flex-wrap gap-1.5">
                      {skill.tags.slice(3).map((tag) => (
                        <li key={tag} className="rounded bg-tint px-2 py-0.5 text-xs text-muted">{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
