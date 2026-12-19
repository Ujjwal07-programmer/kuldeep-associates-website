import React from 'react';
import { motion } from 'framer-motion';
import { Check, Landmark } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/firmData';

export const AboutTimeline: React.FC = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-alabaster-warm py-24 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                {ABOUT_CONTENT.eyebrow}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] text-ink sm:text-[2.85rem]">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="mt-6 text-lg font-medium leading-relaxed text-obsidian">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para.slice(0, 28)}>{para}</p>
              ))}
            </div>

            {/* Core Principles */}
            <div className="mt-9 space-y-4 border-t border-slate-300/70 pt-8">
              {ABOUT_CONTENT.values.map((val) => (
                <div key={val.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gold/15 text-obsidian">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-ink">
                      {val.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Vertical Animated Milestone Timeline */}
          <div className="lg:col-span-6">
            <div className="rounded-md border border-slate-200/90 bg-white p-7 shadow-prestige sm:p-10">
              <div className="mb-8 flex items-center justify-between border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-obsidian text-gold-light">
                    <Landmark className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink">
                      Firm Journey
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
                      Key Milestones
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-medium text-ink-subtle">
                  Ghaziabad &amp; NCR
                </span>
              </div>

              <div className="relative pl-7 sm:pl-9">
                {/* Vertical Gold Axis Line */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-gold via-gold/60 to-slate-200 sm:left-[9px]"
                />

                <div className="space-y-8">
                  {ABOUT_CONTENT.milestones.map((milestone, idx) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative"
                    >
                      {/* Marker Dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-7 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-white sm:-left-9 sm:h-5 sm:w-5 ${
                          idx === ABOUT_CONTENT.milestones.length - 1
                            ? 'ring-4 ring-gold/20'
                            : ''
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      </span>

                      <span className="inline-block rounded-sm bg-obsidian px-2.5 py-0.5 font-sans text-[11px] font-semibold tracking-[0.14em] text-gold-light">
                        {milestone.year}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                        {milestone.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {milestone.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
