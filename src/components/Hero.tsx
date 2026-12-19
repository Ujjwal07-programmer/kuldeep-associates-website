import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, MessageCircle, Scale, ShieldCheck } from 'lucide-react';
import { FIRM_INFO, HERO_CONTENT, getWhatsAppUrl } from '../data/firmData';
import { HeroGeometry3D } from './HeroGeometry3D';
import { MagneticButton } from './MagneticButton';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="grain-overlay relative overflow-hidden bg-obsidian pt-28 text-slate-100 sm:pt-32 lg:min-h-[92vh] lg:pt-36"
    >
      {/* Subtle architectural grid & ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-obsidian opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[580px] w-[580px] rounded-full bg-radial-gold blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-15%] h-[420px] w-[520px] rounded-full bg-radial-navy blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5"
          >
            <Scale className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.75rem] font-semibold leading-[1.06] tracking-[-0.015em] text-slate-50 sm:text-6xl lg:text-[4.25rem]"
          >
            {HERO_CONTENT.headlineLine1}{' '}
            <span className="italic text-gold-gradient">
              {HERO_CONTENT.headlineAccent}
            </span>{' '}
            {HERO_CONTENT.headlineLine2}
          </motion.h1>

          {/* Three Core Pillars Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-y-2 border-y border-gold/20 py-3.5"
          >
            {FIRM_INFO.pillars.map((pillar, idx) => (
              <React.Fragment key={pillar}>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light sm:text-[13px]">
                  {pillar}
                </span>
                {idx < FIRM_INFO.pillars.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-3.5 h-3.5 w-px bg-gold/40 sm:mx-5"
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-[17px]"
          >
            {HERO_CONTENT.subheadline}
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <MagneticButton
              as="a"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-gold group inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-gold bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian shadow-gold transition-all duration-300 hover:bg-gold-light sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" strokeWidth={2} />
              <span>{HERO_CONTENT.primaryCta}</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#services"
              className="focus-gold group inline-flex w-full items-center justify-center gap-2 rounded-sm border border-slate-500/40 bg-obsidian-light/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100 backdrop-blur-sm transition-all duration-300 hover:border-gold/60 hover:text-gold-light sm:w-auto"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" strokeWidth={1.8} />
            </MagneticButton>
          </motion.div>

          {/* Micro Credibility Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Direct Partner Counsel
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              ROC · GST · ITR · PF/ESI · IP
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Shipra Suncity, Indirapuram
            </span>
          </motion.div>
        </div>

        {/* Right 3D Architectural Centerpiece Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <HeroGeometry3D />

          {/* Floating Glassmorphic Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark absolute bottom-4 left-2 z-20 flex items-center gap-3.5 rounded-md px-4 py-3 shadow-glass-dark sm:bottom-10 sm:left-0 lg:-left-6 animate-float-gentle"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/15 text-gold-light">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-none text-slate-50">
                {HERO_CONTENT.trustBadgeCount}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-slate-300">
                {HERO_CONTENT.trustBadgeLabel}
              </p>
            </div>
          </motion.div>

          {/* Subtle Top-Right Practice Descriptor Chip */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="glass-dark absolute right-2 top-6 z-20 hidden rounded-sm px-3.5 py-2 sm:block"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Est. {FIRM_INFO.establishedYear} · Ghaziabad
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gold Hairline */}
      <div aria-hidden="true" className="gold-rule relative z-10 w-full" />
    </section>
  );
};
