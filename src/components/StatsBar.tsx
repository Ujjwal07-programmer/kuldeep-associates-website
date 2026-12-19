import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS_METRICS, StatMetric } from '../data/firmData';

const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const duration = 1500;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Smooth easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const StatsBar: React.FC = () => {
  return (
    <section
      aria-label="Firm track record metrics"
      className="relative bg-obsidian-light py-14 text-slate-100 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {STATS_METRICS.map((stat: StatMetric, index: number) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col items-center px-4 text-center md:items-start md:px-8 md:text-left ${
                index !== 0 ? 'md:border-l md:border-gold/20' : 'md:pl-0'
              } ${index % 2 === 1 ? 'border-l border-gold/15 md:border-l-gold/20' : ''}`}
            >
              <p className="font-display text-4xl font-semibold tracking-tight text-gold-light sm:text-[2.75rem]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-400">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="gold-rule mt-14 w-full sm:mt-16" />
    </section>
  );
};
