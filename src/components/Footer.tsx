import React from 'react';
import { MapPin, MessageCircle, Phone, Scale } from 'lucide-react';
import {
  CONTACT,
  DISCLAIMER,
  FIRM_INFO,
  NAV_LINKS,
  SERVICES,
  ServiceItem,
  getWhatsAppUrl,
} from '../data/firmData';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-obsidian text-slate-300">
      <div aria-hidden="true" className="gold-rule w-full" />

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="focus-gold inline-flex items-center gap-3.5 rounded-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/60 bg-obsidian-light">
                <span className="font-display text-base font-bold tracking-wider text-gold-light">
                  {FIRM_INFO.monogram}
                </span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold text-slate-50">
                  {FIRM_INFO.name}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold/85">
                  Corporate · Tax · Industrial Law
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Dedicated corporate, taxation, and industrial law advisory based
              in Indirapuram, Ghaziabad — supporting founders, SMEs, and
              established enterprises with clarity and statutory precision.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-gold inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold hover:text-obsidian"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={`tel:+${CONTACT.phoneRaw}`}
                className="focus-gold inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-gold/50 hover:text-gold-light"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-gold text-slate-400 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Our Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="focus-gold text-left text-slate-400 transition-colors hover:text-gold-light"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Location */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Office Address
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p className="leading-relaxed">
                  {CONTACT.addressLine1}
                  <br />
                  {CONTACT.addressLine2}
                  <br />
                  {CONTACT.cityStatePin}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:+${CONTACT.phoneRaw}`}
                  className="text-slate-200 transition-colors hover:text-gold-light"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal / Bar Council Disclaimer */}
        <div className="mt-14 rounded-sm border border-gold/15 bg-obsidian-light/70 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Scale className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light/90">
                {DISCLAIMER.heading}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {DISCLAIMER.text}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {currentYear} {FIRM_INFO.name}. All rights reserved.
          </p>
          <p>{FIRM_INFO.cityLine}</p>
        </div>
      </div>
    </footer>
  );
};
