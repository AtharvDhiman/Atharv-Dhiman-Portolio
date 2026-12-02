import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const EMAIL = 'ayushdhiman.9997@gmail.com';

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/atharv-dhiman-080825329' },
  { label: 'GitHub', href: 'https://github.com/AtharvDhiman' },
  { label: 'BEL FinRisk', href: 'https://fin-risk-credit-risk-and-loan-recom-five.vercel.app' },
  { label: 'RetainAI', href: 'https://employee-attrition-system.vercel.app/' },
];

export function ContactFooterSection() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the email address above to copy it manually.');
    }
  }

  const footerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const revealProgress = useSpring(scrollYProgress, { stiffness: 38, damping: 13, restDelta: 0.0001 });
  const introY = useTransform(revealProgress, [0, 0.55], [36, 0]);
  const linksY = useTransform(revealProgress, [0.08, 0.7], [58, 0]);
  const wordY = useTransform(revealProgress, [0.18, 1], ['95%', '0%']);

  return (
    <footer id="contact" ref={footerRef} className="border-t border-stroke bg-tint text-text-primary">
      <div className="editorial-wrap flex min-h-[75svh] flex-col justify-between pt-14 pb-6 sm:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
          <motion.div style={reduceMotion ? undefined : { y: introY }}>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted">Get in touch</p>
            <h2 className="max-w-xl font-display text-5xl leading-[0.98] tracking-tight sm:text-7xl">
              Let’s build something <em className="text-accent">predictive.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Open to data science and machine learning roles. Based in Ghaziabad, Uttar Pradesh.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a className="editorial-button" href={`mailto:${EMAIL}`}>
                {EMAIL} <span aria-hidden="true">↗</span>
              </a>
              <a className="editorial-link text-sm" href="tel:+918218367873">+91 8218367873</a>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" onClick={copyEmail} className="cursor-pointer rounded-full border border-stroke bg-surface px-4 py-2 text-sm font-semibold text-accent hover:border-accent">
                Copy email
              </button>
              <a href="/Atharv-Dhiman-Resume.pdf" download className="editorial-link px-2 py-2 text-sm">
                Download résumé <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p role="status" className="mt-1 min-h-5 text-xs text-muted">{copyStatus}</p>
          </motion.div>

          <motion.nav aria-label="Social profiles and live projects" className="border-t border-stroke"
            style={reduceMotion ? undefined : { y: linksY }}>
            {FOOTER_LINKS.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-stroke py-3 text-sm font-medium hover:text-accent">
                {label}
                <span aria-hidden="true" className="text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1">↗</span>
              </a>
            ))}
          </motion.nav>
        </div>

        <div className="mt-12 sm:mt-16">
          <div id="footer-signature" className="overflow-hidden" aria-hidden="true">
            <motion.p className="whitespace-nowrap py-[0.08em] font-display text-[clamp(2rem,14.3vw,12rem)] leading-none tracking-[-0.055em]"
              style={reduceMotion ? undefined : { y: wordY }}>
              Atharv <em className="text-accent">Dhiman</em>
            </motion.p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stroke pt-4 text-xs text-muted">
            <span>© {new Date().getFullYear()} Atharv Dhiman. All rights reserved.</span>
            <a className="editorial-link" href="#hero">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}