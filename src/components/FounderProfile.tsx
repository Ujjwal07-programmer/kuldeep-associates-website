import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, MessageCircle, Quote } from 'lucide-react';
import { FIRM_INFO, FOUNDER_PROFILE, getWhatsAppUrl } from '../data/firmData';

export const FounderProfile: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const showPortrait = Boolean(FOUNDER_PROFILE.portraitUrl) && !imageError;

  return (
    <section
      id="founder"
      className="grain-overlay relative scroll-mt-20 overflow-hidden bg-obsidian py-24 text-slate-100 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-1/4 h-[460px] w-[460px] rounded-full bg-radial-gold blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-obsidian opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Frame Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Decorative offset champagne-gold frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 inset-4 rounded-sm border border-gold/40"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gold/30 bg-obsidian-light shadow-glass-dark">
                {showPortrait ? (
                  <img
                    src={FOUNDER_PROFILE.portraitUrl}
                    alt={FOUNDER_PROFILE.portraitAlt}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  /* Intentional Prestige Placeholder Portrait Frame until headshot is added */
                  <div className="relative flex h-full w-full flex-col items-center justify-between p-8 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(197,160,89,0.2)_0%,rgba(17,26,46,0.4)_50%,rgba(11,17,32,0.95)_100%)]"
                    />
                    <div className="relative z-10 flex w-full items-center justify-between text-[10px] font-semibold uppercase tracking-[0.24em] text-gold/80">
                      <span>{FIRM_INFO.monogram}</span>
                      <span>Principal</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="flex h-32 w-32 items-center justify-center rounded-full border border-gold/45 bg-obsidian/70 shadow-inner sm:h-36 sm:w-36">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-gold/45 sm:h-28 sm:w-28">
                          <span className="font-serif text-4xl font-semibold tracking-wider text-gold-light sm:text-5xl">
                            KG
                          </span>
                        </div>
                      </div>
                      <p className="mt-7 font-serif text-3xl font-semibold text-slate-50">
                        {FOUNDER_PROFILE.name}
                      </p>
                      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light/90">
                        Founder &amp; Lead Advisor
                      </p>
                      <div className="gold-rule my-5 w-28" />
                      <p className="max-w-[230px] text-[11px] leading-relaxed text-slate-400">
                        Portrait placeholder — add headshot at{' '}
                        <code className="rounded bg-white/5 px-1 py-0.5 text-gold-light/90">
                          public/images/kuldeep-gupta.jpg
                        </code>
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-1.5 text-[11px] text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      <span>{FOUNDER_PROFILE.locationTag}</span>
                    </div>
                  </div>
                )}

                {/* Bottom subtle nameplate when real image is loaded */}
                {showPortrait && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-transparent p-6 pt-16">
                    <p className="font-serif text-2xl font-semibold text-slate-50">
                      {FOUNDER_PROFILE.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold-light">
                      {FOUNDER_PROFILE.locationTag}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                {FOUNDER_PROFILE.eyebrow}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl">
              {FOUNDER_PROFILE.name}
            </h2>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-gold/90">
              {FOUNDER_PROFILE.role}
            </p>

            {/* Legal Philosophy Quote */}
            <blockquote className="mt-7 border-l-2 border-gold pl-5 sm:pl-6">
              <Quote
                className="mb-2 h-5 w-5 text-gold/60"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p className="font-serif text-xl italic leading-relaxed text-slate-100 sm:text-2xl">
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-7 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {FOUNDER_PROFILE.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 26)}>{paragraph}</p>
              ))}
            </div>

            {/* Education & Qualifications Badges */}
            <div className="mt-8">
              <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                <Award className="h-3.5 w-3.5 text-gold" />
                Practice Credentials &amp; Focus
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FOUNDER_PROFILE.qualifications.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-sm border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-xs font-medium text-gold-light"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] italic text-slate-400">
                {FOUNDER_PROFILE.qualificationsNote}
              </p>
            </div>

            {/* Experience Highlights Grid */}
            <div className="mt-9 grid gap-4 border-t border-gold/20 pt-7 sm:grid-cols-3">
              {FOUNDER_PROFILE.experienceHighlights.map((item) => (
                <div
                  key={item.metric}
                  className="rounded-sm border border-white/[0.08] bg-obsidian-light/70 p-4"
                >
                  <p className="font-display text-lg font-semibold text-gold-light">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppUrl(
                  'Hello Kuldeep ji, I would like to book a consultation with Kuldeep & Associates.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-gold inline-flex items-center gap-2.5 rounded-sm border border-gold bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>Speak with Kuldeep Gupta</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
