import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT, FIRM_INFO, NAV_LINKS, getWhatsAppUrl } from '../data/firmData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const topBarRef = useRef<HTMLDivElement>(null);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();

    const targetId = href.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;

    // Unlock scroll synchronously before closing the drawer so mobile browsers
    // do not ignore or suppress navigation while body overflow is hidden.
    document.body.style.overflow = '';
    setMobileOpen(false);

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    // Wait two frames so the unlocked overflow state is committed before scrolling.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!targetEl || targetId === 'top') {
          window.scrollTo({ top: 0, behavior });
          return;
        }
        // Measure only the top bar row (not the drawer) plus vertical header padding.
        const barHeight = topBarRef.current?.offsetHeight ?? 44;
        const headerOffset = barHeight + 24;
        const targetTop =
          targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior });
      });
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        mobileOpen
          ? 'border-b border-gold/20 bg-obsidian py-3 shadow-glass-dark'
          : scrolled
            ? 'border-b border-gold/20 bg-obsidian/95 py-3 shadow-glass-dark backdrop-blur-xl'
            : 'border-b border-white/[0.06] bg-obsidian/45 py-4 backdrop-blur-md'
      }`}
    >
      <div
        ref={topBarRef}
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Monogram & Firm Name */}
        <a
          href="#top"
          onClick={(e) => {
            if (mobileOpen) handleMobileNavClick(e, '#top');
          }}
          className="focus-gold group flex items-center gap-3.5 rounded-sm"
          aria-label={`${FIRM_INFO.name} — Back to top`}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-gold/60 bg-obsidian-light transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
            <span className="font-display text-sm font-bold tracking-wider text-gold-light">
              {FIRM_INFO.monogram}
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-wide text-slate-100 sm:text-lg">
              {FIRM_INFO.name}
            </span>
            <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.22em] text-gold/80 sm:block">
              Corporate · Tax · Industrial Law
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.filter((item) => item.label !== 'Process' && item.label !== 'FAQ').map(
            (item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-gold relative py-1 text-[13px] font-medium tracking-wide text-slate-300 transition-colors duration-200 hover:text-gold-light"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop Action */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:+${CONTACT.phoneRaw}`}
            className="focus-gold inline-flex items-center gap-1.5 rounded-sm px-2.5 py-2 text-xs font-medium tracking-wide text-slate-300 transition-colors hover:text-gold-light"
            aria-label={`Call ${CONTACT.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="focus-gold inline-flex items-center justify-center rounded-sm border border-gold bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold transition-all duration-300 hover:bg-gold-light hover:shadow-lg"
          >
            Book Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="focus-gold inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 text-slate-100 transition-colors hover:border-gold hover:text-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/15 bg-obsidian lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col px-6 pb-8 pt-4"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                  className="border-b border-white/[0.07] py-3.5 text-base font-medium text-slate-200 transition-colors hover:text-gold-light"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={(e) => handleMobileNavClick(e, '#contact')}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
                >
                  Book Consultation
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold/40 bg-obsidian-light px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light"
                >
                  Chat on WhatsApp · {CONTACT.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
