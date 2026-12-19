import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT, SERVICES, getWhatsAppUrl } from '../data/firmData';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  service: SERVICES[0].title,
  message: '',
};

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'submitting' | 'success';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const validate = (requireEmail = false): boolean => {
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return false;
    }
    if (requireEmail && (!form.email.trim() || !form.email.includes('@'))) {
      setError('Please enter a valid email address to send via email.');
      return false;
    }
    return true;
  };

  const buildMessageBody = () => {
    return [
      `Hello Kuldeep & Associates,`,
      ``,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Service Inquiry: ${form.service}`,
      form.message.trim() ? `Details: ${form.message.trim()}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleWhatsAppSubmit = () => {
    if (!validate(false)) return;
    const url = getWhatsAppUrl(buildMessageBody());
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus({
      type: 'success',
      text: 'WhatsApp chat opened with your formatted inquiry details.',
    });
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate(true)) return;

    // Optional webhook integration (Google Sheets Apps Script / Formspree / EmailJS)
    if (CONTACT.formWebhookUrl) {
      try {
        setStatus({ type: 'submitting', text: 'Submitting your inquiry...' });
        const response = await fetch(CONTACT.formWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!response.ok) throw new Error('Webhook failed');
        setStatus({
          type: 'success',
          text: 'Thank you. Your inquiry has been recorded and our team will contact you shortly.',
        });
        setForm(INITIAL_FORM);
        return;
      } catch {
        // Gracefully fall through to mailto: if webhook fails
      }
    }

    const subject = encodeURIComponent(
      `Consultation Inquiry — ${form.service} (${form.name.trim()})`
    );
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: `Email draft opened addressed to ${CONTACT.email}.`,
    });
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-alabaster py-24 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Contact &amp; Consultation
            </span>
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Start a Confidential Conversation
          </h2>
          <p className="mt-4 text-base text-ink-muted">
            Submit your details below to open a pre-filled WhatsApp consultation
            immediately or send your inquiry via email.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Dual-Channel Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-md border border-slate-200/90 bg-white p-7 shadow-prestige sm:p-9 lg:col-span-7"
          >
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Request Advisory Callback
            </h3>
            <p className="mt-1 text-xs text-ink-subtle">
              Fields marked * are required for fast scheduling.
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Arjun Mehta"
                    className="focus-gold w-full rounded-sm border border-slate-300 bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-gold focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="focus-gold w-full rounded-sm border border-slate-300 bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-gold focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="focus-gold w-full rounded-sm border border-slate-300 bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-gold focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    Service Required *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="focus-gold w-full rounded-sm border border-slate-300 bg-alabaster/50 px-4 py-3 text-sm text-ink transition-colors focus:border-gold focus:bg-white"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.shortTitle}
                      </option>
                    ))}
                    <option value="General Legal / Compliance Consultation">
                      General Legal / Compliance Consultation
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  Brief Requirement
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share entity type, registration state, notice deadline, or questions..."
                  className="focus-gold w-full resize-y rounded-sm border border-slate-300 bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-gold focus:bg-white"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-sm border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              {status.type === 'success' && (
                <p
                  role="status"
                  className="flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{status.text}</span>
                </p>
              )}

              {/* Dual Submission CTAs */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="focus-gold inline-flex flex-1 items-center justify-center gap-2.5 rounded-sm border border-gold bg-obsidian px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light transition-all hover:bg-obsidian-lighter"
                >
                  <MessageCircle className="h-4 w-4 text-gold" strokeWidth={2} />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="focus-gold inline-flex flex-1 items-center justify-center gap-2.5 rounded-sm border border-gold bg-gold/15 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-obsidian transition-all hover:bg-gold hover:text-obsidian disabled:opacity-60"
                >
                  <Send className="h-4 w-4" strokeWidth={1.9} />
                  <span>
                    {status.type === 'submitting'
                      ? 'Sending...'
                      : 'Send via Email'}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right: Office Details & Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-md border border-gold/30 bg-obsidian p-7 text-slate-100 shadow-prestige">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Registered Office
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-slate-50">
                Indirapuram, Ghaziabad
              </h3>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-gold/10 text-gold-light">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-slate-100">
                      {CONTACT.addressLine1}
                    </p>
                    <p className="text-slate-300">{CONTACT.addressLine2}</p>
                    <p className="text-slate-300">{CONTACT.cityStatePin}</p>
                    <a
                      href={CONTACT.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold-light transition-colors hover:text-gold"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-gold/10 text-gold-light">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Direct Line &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:+${CONTACT.phoneRaw}`}
                      className="mt-0.5 block font-sans text-base font-semibold text-slate-50 transition-colors hover:text-gold-light"
                    >
                      {CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-gold/10 text-gold-light">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Email Correspondence
                    </p>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="mt-0.5 block break-all font-medium text-slate-100 transition-colors hover:text-gold-light"
                    >
                      {CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/[0.08] pt-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-gold/10 text-gold-light">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="w-full space-y-1.5 text-xs">
                    {CONTACT.officeHours.map((oh) => (
                      <div
                        key={oh.day}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-slate-400">{oh.day}</span>
                        <span className="font-medium text-slate-100">
                          {oh.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Responsive Google Maps Embed */}
            <div className="relative h-60 w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-sm lg:flex-1">
              <iframe
                title="Kuldeep & Associates Office Location — Royal Tower Market, Shipra Suncity, Indirapuram"
                src={CONTACT.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
