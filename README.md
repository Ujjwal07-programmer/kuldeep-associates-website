# Kuldeep & Associates — Corporate, Taxation & Industrial Law Website

Modern, responsive React + TypeScript + Tailwind CSS + Framer Motion website for **Kuldeep & Associates**, led by **Kuldeep Gupta** in Indirapuram, Ghaziabad.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Easy Customization (`src/data/firmData.ts`)

All firm copy, phone/WhatsApp links, office hours, metrics, services, founder bio, qualifications, timeline milestones, testimonials, FAQs, and legal disclaimer live in **one single file**:

- [`src/data/firmData.ts`](src/data/firmData.ts)

### 1. Add Kuldeep Gupta's Headshot
Place a high-resolution vertical portrait (`4:5` ratio recommended) at:

```text
public/images/kuldeep-gupta.jpg
```

Then set `FOUNDER_PROFILE.portraitUrl` in `src/data/firmData.ts` to `'./images/kuldeep-gupta.jpg'` (relative path works on both GitHub Pages subpaths and Vercel). Until then, the Founder Spotlight cleanly renders a bespoke gold monogram placeholder frame (`KG`) with zero console 404 warnings.

### 2. Wire Your Email / Google Sheets Webhook (Optional)
By default, the Contact section offers two live channels:
- **Send via WhatsApp** — opens a pre-formatted chat to `+91 9971759992`.
- **Send via Email** — opens a pre-filled `mailto:` draft to `CONTACT.email`.

To submit directly to Formspree, EmailJS REST API, or a Google Sheets Apps Script Web App, paste the endpoint URL into `CONTACT.formWebhookUrl` in `src/data/firmData.ts` and update `CONTACT.email`.

### 3. Verify Placeholder Content
Update the following placeholder sections inside `src/data/firmData.ts` before publishing:
- `STATS_METRICS` (client count, experience years, filings, retention)
- `ABOUT_CONTENT.milestones` (founding year & milestone history)
- `FOUNDER_PROFILE.qualifications` (exact degrees, bar/institute credentials)
- `TESTIMONIALS` (verified client reviews)
- `CONTACT.email` (official firm email address)
