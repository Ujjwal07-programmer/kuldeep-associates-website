import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  Phone,
  Users,
  X,
} from 'lucide-react';
import { CONTACT, ServiceItem, getWhatsAppUrl } from '../data/firmData';

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceDrawer: React.FC<ServiceDrawerProps> = ({
  service,
  onClose,
}) => {
  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-alabaster text-ink shadow-2xl"
          >
            {/* Dark Prestige Drawer Header */}
            <div className="relative bg-obsidian px-6 pb-7 pt-6 text-slate-100 sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                    Practice {service.number} · {service.categoryLabel}
                  </span>
                  <h2
                    id="service-drawer-title"
                    className="mt-4 font-serif text-3xl font-semibold leading-tight text-slate-50"
                  >
                    {service.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service details"
                  className="focus-gold inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/30 text-slate-200 transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold-light"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 border-t border-gold/20 pt-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  <span>{service.turnaround}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-gold" />
                  <span>{service.idealFor}</span>
                </span>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Overview
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {service.overview}
                </p>
              </div>

              <div className="my-7 h-px bg-slate-200" />

              {/* What's Included */}
              <div>
                <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian">
                  <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                  What&apos;s Included
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.whatsIncluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-sm border border-slate-200/80 bg-white px-4 py-3 text-sm text-ink"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="my-7 h-px bg-slate-200" />

              {/* Documents Required */}
              <div>
                <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian">
                  <FileText className="h-4 w-4 text-gold-dark" />
                  Indicative Documents Required
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.documentsRequired.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-gold bg-gold/20" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs italic text-ink-subtle">
                  *Exact documentation may vary slightly depending on entity type
                  and state jurisdiction.
                </p>
              </div>
            </div>

            {/* Sticky Bottom CTA Bar */}
            <div className="border-t border-slate-200 bg-white px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={getWhatsAppUrl(service.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-gold inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-obsidian px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light transition-colors hover:bg-obsidian-lighter"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <a
                  href={`tel:+${CONTACT.phoneRaw}`}
                  className="focus-gold inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 bg-gold/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
