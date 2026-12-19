import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT, getWhatsAppUrl } from '../data/firmData';

export const WhatsAppFab: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Kuldeep & Associates on WhatsApp (${CONTACT.phoneDisplay})`}
        className="focus-gold group relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-obsidian text-gold-light shadow-prestige-lg transition-transform duration-300 hover:scale-105 hover:bg-obsidian-lighter sm:h-[60px] sm:w-[60px]"
      >
        {/* Subtle pulsing champagne gold halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-gold/55 animate-pulse-ring"
        />
        <MessageCircle className="relative z-10 h-6 w-6 text-gold sm:h-7 sm:w-7" strokeWidth={1.9} />

        {/* Hover Label Tooltip on Desktop */}
        <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-sm border border-gold/30 bg-obsidian px-3.5 py-2 text-xs font-semibold tracking-wide text-slate-100 opacity-0 shadow-glass-dark transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block translate-x-1">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};
