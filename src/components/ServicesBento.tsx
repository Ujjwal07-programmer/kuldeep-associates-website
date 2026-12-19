import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Building2,
  Calculator,
  Clock,
  FileSpreadsheet,
  LucideIcon,
  ShieldCheck,
  Store,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
} from '../data/firmData';

const ICON_MAP: Record<ServiceItem['iconName'], LucideIcon> = {
  Building2,
  FileSpreadsheet,
  Store,
  Calculator,
  ShieldCheck,
  Users,
  UtensilsCrossed,
  Award,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  isWide: boolean;
  onSelect: (service: ServiceItem) => void;
}

const ServiceTiltCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  isWide,
  onSelect,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [hovered, setHovered] = useState(false);

  const Icon = ICON_MAP[service.iconName];

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 7,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'}
      style={{ perspective: 1000 }}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(service)}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: hovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(6px)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transition: hovered
            ? 'transform 0.12s ease-out, box-shadow 0.25s ease, border-color 0.25s ease'
            : 'transform 0.45s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.35s ease',
        }}
        className={`focus-gold group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-md border bg-white p-7 text-left shadow-sm transition-colors sm:p-8 ${
          hovered
            ? 'border-gold/70 shadow-prestige'
            : 'border-slate-200/90 hover:border-gold/60'
        }`}
      >
        {/* Subtle cursor-tracked gold sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(320px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(197, 160, 89, 0.11), transparent 65%)`,
          }}
        />

        {/* Top Row: Number, Icon, Category Badge */}
        <div className="relative z-10 w-full">
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/30 bg-obsidian text-gold-light transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
              <Icon className="h-5 w-5" strokeWidth={1.7} />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-slate-200 bg-alabaster px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors group-hover:border-gold/40 group-hover:text-gold-dark">
                {service.categoryLabel}
              </span>
              <span className="font-display text-lg font-medium text-slate-300 transition-colors group-hover:text-gold">
                {service.number}
              </span>
            </div>
          </div>

          <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-obsidian sm:text-[1.6rem]">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {service.summary}
          </p>

          {/* Extra visual highlights on wide Bento cards */}
          {isWide && (
            <ul className="mt-5 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
              {service.whatsIncluded.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-ink-muted"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer CTA row */}
        <div className="relative z-10 mt-7 flex w-full items-center justify-between border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-subtle">
            <Clock className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.7} />
            <span>{service.turnaround}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors group-hover:text-gold-dark">
            <span>View Details</span>
            <ArrowUpRight
              className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </span>
        </div>
      </button>
    </motion.div>
  );
};

interface ServicesBentoProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-alabaster py-24 text-ink sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light opacity-60"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                Practice Areas &amp; Filings
              </span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
              Comprehensive Legal, Tax &amp; Compliance Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Select any practice card below to explore exact inclusions, required
              document checklists, turnaround estimates, and instant WhatsApp
              consultation.
            </p>
          </motion.div>

          {/* Animated Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            role="tablist"
            aria-label="Filter services by practice category"
            className="flex flex-wrap gap-1.5 rounded-md border border-slate-200 bg-white p-1.5 shadow-sm"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`focus-gold relative rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-obsidian'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-gold/25 border border-gold/60"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive Bento Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const isWide =
                activeCategory === 'all' && service.featuredSpan === 'wide';
              return (
                <ServiceTiltCard
                  key={service.id}
                  service={service}
                  index={index}
                  isWide={isWide}
                  onSelect={onSelectService}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Advisory Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-md border border-gold/30 bg-obsidian px-6 py-6 text-slate-100 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-serif text-2xl font-semibold text-slate-50">
              Need a custom compliance roadmap or notice reply?
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Combine corporate, tax, and industrial filings under one dedicated
              retainer tailored to your entity.
            </p>
          </div>
          <a
            href="#contact"
            className="focus-gold inline-flex shrink-0 items-center justify-center rounded-sm bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
          >
            Request Advisory Call
          </a>
        </div>
      </div>
    </section>
  );
};
