# Bluepine Loans — Frontend

Next.js (App Router) + TypeScript + Tailwind CSS v4 marketing site.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Structure

```
app/                    Routes (home, how-it-works, rates-and-fees, about-us, faq, contact, apply, track-loan, legal/[slug])
components/ui/          Reusable primitives: Button/ButtonLink, Container, Section, SectionHeading, FeatureCard, Accordion, FormField, Logo
components/sections/    Composed page sections: Hero, LoanEstimator, StatsBar, FeatureGrid, ProcessSteps, CtaBanner, PageHeader
components/layout/      Header (responsive nav) and Footer
components/forms/       ContactForm (client-side validation)
config/site.ts          Brand name, contact details, loan limits, navigation — edit here first
data/                   Page content (solutions, steps, FAQs, legal page list)
lib/                    Helpers: loan math, currency formatting, metadata, cn()
```

Brand colours live in `app/globals.css` under `@theme` (`brand-*` indigo, `accent-*` amber).

## Apply & track

- `/apply`: 5-step wizard (`components/apply/`). Validation in `components/apply/validation.ts` runs per step in the browser and on the whole payload in `POST /api/apply/submit`.
- `/track-loan`: status lookup by application ID + email via `POST /api/track`.
- Set `BACKEND_API_URL` to forward both to the real backend (see `lib/server/applications.ts`). Without it, an in-memory demo store is used. Demo lookup: ID `34343`, email `demo@bluepineloans.com`.

## Legal pages

Content lives in `data/legal.ts`. It's a draft: have counsel review it and fill in every `[BRACKETED]` placeholder before launch.
