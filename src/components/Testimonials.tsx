import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '../data/firmData';

const TestimonialCard: React.FC<{ item: TestimonialItem }> = ({ item }) => (
  <article className="flex h-full w-[320px] shrink-0 flex-col justify-between rounded-md border border-gold/20 bg-obsidian-light/85 p-6 text-slate-100 transition-colors duration-300 hover:border-gold/55 sm:w-[370px] sm:p-7">
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star
              key={i}
              className="h-3.5 w-3.5 fill-gold text-gold"
              strokeWidth={1.5}
            />
          ))}
        </div>
        <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
          {item.serviceTag}
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
        &ldquo;{item.quote}&rdquo;
      </p>
    </div>

    <div className="mt-6 border-t border-white/[0.08] pt-4">
      <p className="font-serif text-lg font-semibold text-slate-50">
        {item.name}
      </p>
      <p className="text-xs text-slate-400">
        {item.role}, {item.company}
      </p>
    </div>
  </article>
);

export const Testimonials: React.FC = () => {
  // Duplicate array for seamless infinite marquee loop
  const looped = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-20 overflow-hidden bg-obsidian py-24 text-slate-100 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Client Perspectives
              </span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
              Trusted by Founders &amp; Business Leaders
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Hover any card to pause · Representative client reviews
          </p>
        </motion.div>
      </div>

      {/* Auto-pausing Horizontal Marquee */}
      <div className="marquee-track relative mt-12 w-full overflow-hidden">
        {/* Soft gradient edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-obsidian to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-obsidian to-transparent sm:w-28"
        />

        <div className="marquee-content flex w-max gap-6 px-3 animate-marquee-slow">
          {looped.map((item, idx) => (
            <TestimonialCard key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="gold-rule mt-20 w-full" />
    </section>
  );
};
