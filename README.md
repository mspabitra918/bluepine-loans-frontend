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
