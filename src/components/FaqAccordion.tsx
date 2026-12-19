import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/firmData';

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 bg-alabaster-warm py-24 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Frequently Asked Questions
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Answers to Common Client Queries
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-ink-muted sm:text-base">
            Quick guidance on timelines, required documentation, remote filings,
            and ongoing compliance retainers.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-slate-200 rounded-md border border-slate-200/90 bg-white shadow-sm">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${faq.id}`}
                  id={`trigger-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="focus-gold flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-alabaster/70 sm:px-8 sm:py-6"
                >
                  <div className="pr-2">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {faq.category}
                    </span>
                    <span className="mt-1 block font-serif text-xl font-semibold leading-snug text-ink sm:text-[1.4rem]">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                      isOpen
                        ? 'border-gold bg-obsidian text-gold-light'
                        : 'border-slate-200 bg-alabaster text-ink-muted'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`trigger-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-6 text-sm leading-relaxed text-ink-muted sm:px-8 sm:pb-7 sm:text-[15px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
