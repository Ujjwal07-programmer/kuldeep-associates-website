import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/firmData';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 bg-alabaster py-24 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Why Choose Us · How We Work
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Structured Execution from Day One
          </h2>
          <p className="mt-4 text-base text-ink-muted">
            Transparent fees, deadline precision, and direct WhatsApp access at
            every stage of your legal and taxation lifecycle.
          </p>
        </motion.div>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-gold/20 via-gold/65 to-gold/20 lg:block"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col justify-between rounded-md border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold/60 hover:shadow-prestige sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-gold/50 bg-obsidian font-display text-lg font-semibold text-gold-light">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-5 w-5 text-gold/70 lg:block"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-ink sm:text-[1.7rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {item.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                {item.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-xs font-medium text-ink"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
