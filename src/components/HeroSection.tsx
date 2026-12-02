import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Starfield, sampleGlyphs } from '../lib/starfield';

const APPLICANTS = 51336;
const APPLICANT_COUNT = APPLICANTS.toLocaleString('en-US');

function ApplicantPlot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const dotColors = ['--text', '--accent-alt', '--signal'].map(key => styles.getPropertyValue(key).trim());
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const assemblyStart = performance.now();
    let field: Starfield | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let visible = true;
    let disposed = false;
    let pointerX = Number.NaN;
    let pointerY = Number.NaN;

    const draw = () => {
      if (!field) return;
      ctx.clearRect(0, 0, width, height);

      for (let channel = 0; channel < dotColors.length; channel++) {
        ctx.fillStyle = dotColors[channel];
        for (const dot of field.bg) {
          if (dot.ci !== channel) continue;
          ctx.globalAlpha = dot.baseA * 0.4;
          ctx.fillRect(dot.x, dot.y, dot.r * 2, dot.r * 2);
        }
        ctx.globalAlpha = 0.94;
        ctx.beginPath();
        for (const dot of field.con) {
          if (dot.ci !== channel) continue;
          const radius = dot.r * (width < 360 ? 0.62 : 0.76);
          ctx.moveTo(dot.x + radius, dot.y);
          ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const syncLoop = () => {
      if (!visible || document.hidden || reduceMotion) {
        cancelAnimationFrame(frame);
        frame = 0;
        lastFrame = 0;
      } else if (!frame && !disposed) {
        frame = requestAnimationFrame(tick);
      }
    };

    function tick(now: number) {
      frame = 0;
      const elapsed = lastFrame ? (now - lastFrame) / 1000 : 1 / 60;
      lastFrame = now;
      field?.step(elapsed, now, pointerX, pointerY);
      draw();
      syncLoop();
    }

    const resize = () => {
      if (disposed) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const wasDrawn = field !== null;
      field = new Starfield(APPLICANTS, width, height, width < 380 ? 65 : 110);
      const glyph = sampleGlyphs([APPLICANT_COUNT], width < 380 ? 820 : 1350);
      const scale = Math.min((width * 0.79) / glyph.w, (height * 0.52) / glyph.h);
      field.setTargets(glyph, (width - glyph.w * scale) / 2, (height - glyph.h * scale) / 2, scale);
      field.beginAssembly(assemblyStart);

      if (reduceMotion || (wasDrawn && performance.now() - assemblyStart > 2100)) {
        field.snapAssembled();
      }
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
    };
    const onPointerLeave = () => {
      pointerX = Number.NaN;
      pointerY = Number.NaN;
    };

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncLoop();
    });

    resize();
    sizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    document.fonts?.ready.then(resize);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', syncLoop);
    syncLoop();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', syncLoop);
    };
  }, []);

  return (
    <div className="hero-plot relative mx-2 overflow-hidden rounded-lg border border-stroke sm:mx-3">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full">
        {APPLICANT_COUNT} credit applicant records
      </canvas>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="hero-cover editorial-wrap grid items-center gap-9 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs">
          Data scientist <span className="px-1 text-signal" aria-hidden="true">/</span> Machine learning
        </p>
        <h1 className="hero-name font-display">
          Atharv <span className="block italic text-accent">Dhiman</span>
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
          I build predictive models for credit risk, plant health and customer behavior.
          I’m a final-year B.Tech student in Information Technology at ABES Engineering College.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a className="editorial-button" href="#works">
            View projects <span aria-hidden="true">↗</span>
          </a>
          <a className="editorial-link" href="#boundary">
            Watch a model train <span aria-hidden="true">↓</span>
          </a>
        </div>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
        className="overflow-hidden rounded-2xl border border-stroke bg-surface paper-card"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <span className="text-sm font-semibold text-accent">FinRisk</span>
          <span className="text-xs text-muted">BEL internship · 2026</span>
        </div>
        <ApplicantPlot />
        <figcaption className="flex items-center justify-between gap-4 px-5 py-4 text-sm sm:px-6">
          <span className="flex items-center gap-2 text-text-primary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
            <span className="sr-only">{APPLICANT_COUNT} </span>
            Credit applicant records
          </span>
          <a href="#finrisk-project" className="editorial-link shrink-0 text-xs">
            Case study <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </motion.figure>
    </section>
  );
}
