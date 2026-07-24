# DataForta — Company Website

A multi-page marketing site for **DataForta**, a Ghana-based cybersecurity, satellite
and BPO company. Built with **Next.js (App Router)** and styled with **[Vanilla
Framework](https://vanillaframework.io/docs)** plus a custom editorial theme —
cream (`#dad6ca`), ink (`#111`) and orange (`#ff611d`) with bold display type and
alternating light/dark contrast bands.

## Tech stack

- **Next.js 16** (App Router, JavaScript) — statically generated
- **Vanilla Framework** (`vanilla-framework` npm package) compiled via **Sass**
- Custom design layer in `app/globals.scss` (dark theme, gradients, glass cards, animations)
- **next/font** for Inter + Space Grotesk
- No external runtime CSS/JS — everything is bundled

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, partner marquee, solutions, stats, why-us, CTA |
| `/about` | About us — story, values, mission & vision |
| `/solutions` | Overview of all 11 services |
| `/solutions/[slug]` | Individual service detail (generated from `lib/data.js`) |
| `/partners` | 29+ technology partners |
| `/news` | News & insights |
| `/contact` | Contact details + interactive enquiry form |

## Content

All site content — services, partners, stats, news, contact info — lives in
**`lib/data.js`**. Edit that single file to update copy across the whole site.

Partners are sourced from the DataForta partner roster (Check Point, Fortinet,
Palo Alto Networks, Microsoft, Veeam, Trend Micro, and more).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Notes / next steps

- The contact form (`components/ContactForm.js`) currently acknowledges submissions
  client-side only. Wire it to an API route or email service (e.g. Resend) to deliver
  messages. See the comment in that file.
- Deploy-ready for Vercel: `vercel` or push to a connected Git repo.
