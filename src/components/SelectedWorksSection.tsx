import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  category: string;
  domain: string;
  year: string;
  imageUrl: string;
  demoUrl?: string;
  demoLabel?: string;
  repoUrl?: string;
  summary: string;
  description: string;
  highlights: string[];
  skills: string[];
}

const FEATURED_PROJECT: Project = {
  id: 'finrisk',
  domain: 'Finance',
  title: 'FinRisk — Credit Risk & Smart Loan Engine',
  category: 'Bharat Electronics Limited internship',
  year: '2026',
  imageUrl: '/projects/finrisk.jpg',
  demoUrl: 'https://fin-risk-credit-risk-and-loan-recom-five.vercel.app',
  summary: 'I built and deployed a credit scoring and loan recommendation tool during my internship at Bharat Electronics Limited.',
  description: 'Owned FinRisk end to end during a four-week internship at Bharat Electronics Limited (BEL) Central Research Laboratory. Built on 51,336 records and 61 credit-bureau features from the Leading Indian Bank & CIBIL Real-World Dataset (Kaggle), removed 19 redundant or high-null features, and engineered credit-health and income-to-trade-line features. Gradient Boosting reached 0.989 F1 with 98–99% per-class precision. Deployed four risk tiers with loan caps, rates, tenures, 30% FOIR guardrails and risk-adjusted EMI caps, covering a Rs.1,118 Cr book across 45,160 eligible applicants. The Flask app supports live and bulk CSV scoring plus a Power BI star-schema export.',
  highlights: ['0.989 F1 · 98–99% Precision', '51,336 Records · 61 Features', '45,160 Eligible Applicants', 'Power BI Star-Schema Export'],
  skills: ['Python', 'Flask', 'Scikit-Learn', 'PostgreSQL', 'Power BI'],
};

const PROJECTS: Project[] = [
  {
    id: 'plantguard',
    domain: 'Agriculture',
    title: 'PlantGuard AI — Plant Disease Detection',
    category: 'Final year project · Published research',
    year: '2026',
    imageUrl: '/projects/plantguard.png',
    demoUrl: 'https://plant-disease-detection-x3y4.onrender.com/',
    repoUrl: 'https://github.com/AtharvDhiman/plant-disease-detection',
    summary: 'An image classifier for 38 plant disease and healthy classes, with a heat map that shows what drove each prediction.',
    description: 'Trained CNN models with CBAM attention to classify 38 disease and healthy classes across 14 plant species; the deployed EfficientNet-B0 reached 99.06% test accuracy and 0.9904 macro F1 on 17,572 held-out images. Calibrated confidence scores, an image-quality gate and Grad-CAM heat maps let the app decline unreliable photos and show what drove each prediction, at about 31 ms CPU inference per image on Render. Presented as a research paper at ICABCR-2026. The card art is an illustrative Grad-CAM-style render drawn by a script in this site’s repo, not model output.',
    highlights: ['99.06% test accuracy', '0.9904 Macro F1', '38 Classes · 14 Species', '~31 ms CPU Inference'],
    skills: ['PyTorch', 'CBAM Attention', 'Grad-CAM', 'ONNX Runtime'],
  },
  {
    id: 'retainai',
    domain: 'Business analytics',
    title: 'RetainAI — Employee Flight Risk Platform',
    category: 'HR analytics',
    year: '2026',
    imageUrl: '/projects/retainai.jpg',
    demoUrl: 'https://employee-attrition-system.vercel.app/',
    summary: 'A web app that forecasts employee attrition and surfaces the factors most associated with it.',
    description: 'Cloud-deployed predictive analytics web application forecasting employee attrition risk at 91.6% accuracy. Model comparison across Logistic Regression, Random Forest and Gradient Boosting surfaces the key attrition drivers — overtime, commute distance and compensation.',
    highlights: ['91.6% attrition prediction accuracy', 'Key Driver Analysis', 'Batch CSV Processor'],
    skills: ['Python', 'Flask', 'Scikit-Learn', 'Chart.js', 'PostgreSQL'],
  },
  {
    id: 'clv',
    domain: 'Business analytics',
    title: 'Customer Lifetime Value Prediction',
    category: 'HCLTech Career Shaper',
    year: '2026',
    imageUrl: '/projects/clv.png',
    repoUrl: 'https://github.com/AtharvDhiman/HCL-Shaper-Project',
    summary: 'A 12-month customer value model and six segments that help identify where to focus retention efforts.',
    description: 'Modelled 12-month customer lifetime value for 500 customers with BG/NBD and Gamma-Gamma models; six retention-action segments show the top 20% of customers hold 92% of predicted value and only 27% are likely still active. Audited the supplied data first — total_spend turned out to be frequency × recency rather than order value, and the CLV and segment labels carried no signal — so they were rebuilt from the base columns. Linear, Random Forest, Gradient Boosting and MLP regressors were benchmarked (5-fold CV R² up to 0.93, tracked in MLflow) and a Streamlit app scores customers. The card plots the top-20% → 92% result on an illustrative curve.',
    highlights: ['92% of predicted value in the top 20%', '5-Fold CV R² up to 0.93', '500 Customers · 6 Segments'],
    skills: ['Python', 'lifetimes', 'scikit-learn', 'MLflow', 'Streamlit'],
  },
  {
    id: 'crunchdao',
    domain: 'Finance',
    title: 'CrunchDAO — Machine Learning Competitions',
    category: 'Quantitative modelling',
    year: '2026',
    imageUrl: '/projects/crunchdao.png',
    demoUrl: 'https://hub.crunchdao.com',
    demoLabel: 'Competition hub',
    summary: 'Time series and tabular models evaluated on unseen financial data in live competitions.',
    description: 'Competing on live CrunchDAO leaderboards in Structural Break: Real-Time Edition, Synth: Synthetic Price Data and DataCrunch #2 — time-series and tabular modelling scored against out-of-sample financial data, where a submission only counts if it generalizes. The card art is the brief itself: a seeded random walk whose regime breaks at the dashed line, rendered by a from-scratch PNG encoder in this site’s repo.',
    highlights: ['3 live leaderboards', 'Structural-Break Detection', 'Out-of-Sample Scoring'],
    skills: ['Python', 'pandas', 'scikit-learn', 'Time-Series Modelling'],
  },
];

interface ProjectLinksProps {
  project: Project;
  onDetails?: () => void;
  featured?: boolean;
}

function ProjectLinks({ project, onDetails, featured = false }: ProjectLinksProps) {
  const linkClass = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline';

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {onDetails && (
        <button
          type="button"
          onClick={onDetails}
          aria-haspopup="dialog"
          aria-label={(featured ? 'Read case study for ' : 'Details for ') + project.title}
          className={featured
            ? 'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-85'
            : linkClass + ' cursor-pointer'}
        >
          {featured ? 'Read case study' : 'Details'}
          <span aria-hidden="true">→</span>
        </button>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={(project.demoLabel ?? 'Live demo') + ' for ' + project.title + ' (opens in a new tab)'}
          className={linkClass}
        >
          {project.demoLabel ?? 'Live demo'} <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'View ' + project.title + ' on GitHub (opens in a new tab)'}
          className={linkClass}
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

export const SelectedWorksSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState('All');
  const term = query.trim().toLowerCase();
  function matches(project: Project) {
    const searchable = [project.id, project.title, project.domain, project.category, project.summary,
      project.description, ...project.skills, ...project.highlights].join(' ').toLowerCase();
    return (domain === 'All' || project.domain === domain) && searchable.includes(term);
  }
  function clearFilters() {
    setQuery('');
    setDomain('All');
  }
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#finrisk-project') clearFilters();
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const showFeatured = matches(FEATURED_PROJECT);
  const visibleProjects = PROJECTS.filter(matches);
  const count = visibleProjects.length + Number(showFeatured);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  return (
    <section id="works" aria-labelledby="works-title" className="bg-bg py-14 md:py-20">
      <div className="editorial-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mb-10"
        >
          <h2 id="works-title" className="font-display text-5xl leading-[0.95] tracking-tight text-text-primary md:text-7xl">
            Selected <em className="font-normal text-accent">work</em>
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Applied machine learning projects in finance, agriculture and customer analytics.
          </p>
        </motion.div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <input type="search" aria-label="Search projects" placeholder="Search projects or skills"
            value={query} onChange={event => setQuery(event.target.value)}
            className="min-h-11 w-full rounded-full border border-stroke bg-surface px-4 text-sm sm:w-64" />
          <div role="group" aria-label="Project domain" className="flex flex-wrap gap-2">
            {['All', 'Finance', 'Agriculture', 'Business analytics'].map(option => (
              <button key={option} type="button" aria-pressed={domain === option} onClick={() => setDomain(option)}
                className="min-h-10 cursor-pointer rounded-full border border-stroke bg-surface px-4 text-sm text-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent">
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4 flex items-center gap-4 text-sm text-muted">
          <span role="status">{count ? `${count} project${count === 1 ? '' : 's'}` : 'No matching projects'}</span>
          {(query || domain !== 'All') && <button type="button" onClick={clearFilters} className="editorial-link cursor-pointer">Clear filters</button>}
        </div>

        {showFeatured && <motion.article
          id="finrisk-project"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.12 }}
          className="grid overflow-hidden rounded-2xl border border-stroke bg-tint md:grid-cols-[1.15fr_1fr]"
        >
          <div className="bg-accent md:relative">
            <img
              src={FEATURED_PROJECT.imageUrl}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover md:absolute md:inset-0 md:h-full md:aspect-auto"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-xs leading-relaxed text-accent">
              {FEATURED_PROJECT.category} <span aria-hidden="true">·</span> {FEATURED_PROJECT.year}
            </p>
            <h3 className="mt-3 font-display text-5xl leading-none text-text-primary lg:text-6xl">FinRisk</h3>
            <p className="mt-2 text-base font-semibold text-text-primary">Credit risk and loan recommendations</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{FEATURED_PROJECT.summary}</p>

            <dl className="my-5 grid grid-cols-2 divide-x divide-stroke border-y border-stroke py-4">
              <div className="pr-3">
                <dt className="text-xs text-muted">Test F1 score</dt>
                <dd className="mt-1 font-display text-3xl leading-none text-accent">0.989</dd>
              </div>
              <div className="pl-4">
                <dt className="text-xs text-muted">Applicant records</dt>
                <dd className="mt-1 font-display text-3xl leading-none text-accent">51,336</dd>
              </div>
            </dl>

            <ProjectLinks project={FEATURED_PROJECT} onDetails={() => setSelectedProject(FEATURED_PROJECT)} featured />
          </div>
        </motion.article>}

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: (index % 2) * 0.08, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.15 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stroke bg-surface transition-colors hover:border-accent/50"
            >
              <div className="overflow-hidden border-b border-stroke/70 bg-tint">
                <img
                  src={project.imageUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[2/1] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-5 pb-3 sm:px-6">
                <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] leading-relaxed text-muted">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-2 font-display text-3xl leading-[1.1] text-text-primary">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                <p className="mt-4 text-sm font-semibold text-accent">{project.highlights[0]}</p>
                <div className="mt-3 border-t border-stroke/70 pt-1">
                  <ProjectLinks project={project} onDetails={() => setSelectedProject(project)} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-detail-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-stroke bg-surface p-0 text-text-primary shadow-2xl backdrop:bg-text-primary/55 backdrop:backdrop-blur-sm"
      >
        {selectedProject && (
          <div className="relative p-5 sm:p-8">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-stroke bg-surface text-text-primary hover:bg-tint sm:top-5 sm:right-5"
            >
              <span aria-hidden="true">✕</span>
            </button>

            <img
              src={selectedProject.imageUrl}
              alt=""
              className="mb-6 aspect-[2/1] w-full rounded-xl border border-stroke object-cover"
            />

            <p className="font-mono text-xs text-accent">
              {selectedProject.category} <span aria-hidden="true">·</span> {selectedProject.year}
            </p>
            <h3 id="project-detail-title" className="mt-2 font-display text-4xl leading-none text-text-primary">{selectedProject.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">{selectedProject.description}</p>

            <h4 className="mt-6 text-sm font-semibold text-text-primary">Results and implementation</h4>
            <ul className="mt-2 grid gap-2 text-sm text-muted sm:grid-cols-2">
              {selectedProject.highlights.map((highlight) => (
                <li key={highlight} className="rounded-md bg-tint px-3 py-2">{highlight}</li>
              ))}
            </ul>

            <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
              {selectedProject.skills.map((skill) => (
                <li key={skill} className="rounded-md border border-stroke px-2.5 py-1 text-xs text-muted">{skill}</li>
              ))}
            </ul>

            <div className="mt-4 border-t border-stroke pt-2">
              <ProjectLinks project={selectedProject} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
