# Reparo — Marketing Website Brief

## Overview

This document is the complete spec for building the Reparo marketing website. It contains all messaging, design, structure, and copy decisions. Read this entire file before writing any code.

**Tech stack:** Next.js 14+ (App Router) with Tailwind CSS, deployed on Vercel.

---

## Brand & Positioning

**What Reparo is:** An AI-native B2B SaaS platform for supply chain and inventory management, purpose-built for CPG companies.

**Target user:** Supply chain and operations teams at CPG and D2C companies, or any brand selling across multiple channels including e-commerce, marketplaces, and retail. Buyers are typically founders, COOs, VP Operations, or supply chain heads.

**Core positioning:** Reparo replaces the mess of spreadsheets, manual PO tracking, and disconnected tools that CPG brands use today with a single AI-powered platform that tells you what to order, when, and from whom.

**Key differentiators:**
- AI-native from day one (not AI bolted onto legacy software)
- Agentic replenishment — AI agents that autonomously determine what to order, when, and how much
- AI-powered vendor allocation — automatically splits order quantities across vendors based on MOQ, pricing, and past performance
- Smart alerts in plain English — describe business rules in natural language instead of building complex workflows (e.g., "alert me when any SKU drops below 3 days of cover on Amazon")
- Replaces spreadsheet sprawl entirely — one platform instead of 10 tabs across 5 Excel files
- Dead-simple to use — built for operations teams, not engineers. Clean UI, zero learning curve
- Integrates with the tools brands already use (Shopify, Amazon, EasyEcom, Unicommerce, Google Sheets, and more)

**Brand voice:** Clear, confident, and sleek. A single line should be enough to explain what Reparo does. Avoid generic enterprise jargon ("seamless solutions", "leverage insights", "drive value"). Speak the language of operations teams — mention specific pain points (manually splitting POs across vendors, juggling inventory across 5 spreadsheets, zero visibility across channels). The tone should feel like a sharp, well-run operations team wrote it — not a marketing agency. Neat, direct, no fluff. Remember: the buyers are founders, COOs, and supply chain heads — they value clarity and substance over buzzwords.

---

## Design System

### Aesthetic Direction

**Inspiration: Tines.com** — clean, flat, typography-led, generous whitespace, no clutter.

Key design principles:
- **Clean white/light backgrounds** with ample spacing between sections
- **Typography-led** — large bold headlines, muted body text, max 2 font weights in most contexts
- **Flat design** — no gradients, no drop shadows, no glossy effects, no dark hero sections
- **Product UI as the main visual** — use screenshots, mockups, and UI previews rather than stock photos or abstract illustrations
- **Subtle borders** — thin, light gray borders to separate sections and cards
- **Consistent CTA styling** — one primary brand color for all action buttons

### Colors

Purple-forward palette inspired by Tines and Rillet. The purple accent gives the brand a modern, premium feel.

```
Primary:        #1a1a2e (deep navy — headlines, primary text)
Accent:         #7C3AED (vivid purple — CTAs, links, highlights)
Accent hover:   #6D28D9 (deeper purple — button hover states)
Accent light:   #EDE9FE (light purple — subtle backgrounds, badges, highlights)
Accent muted:   #A78BFA (soft purple — secondary accents, icons)
Background:     #FFFFFF (primary background)
Surface:        #FAFAFA (cards, alternating sections)
Border:         #E5E7EB (subtle borders)
Text primary:   #111827 (headings)
Text secondary: #6B7280 (body text, descriptions)
Text muted:     #9CA3AF (captions, helper text)
Success:        #059669 (positive metrics, "up" indicators)
Warning:        #D97706 (alert states)
Danger:         #DC2626 (stockout alerts, critical states)
```

### Typography

Use a clean sans-serif combination:
- **Headlines:** "Inter" or "Instrument Sans" — weight 600-700, tracking tight (-0.02em)
- **Body:** "Inter" — weight 400, tracking normal
- **Monospace (if needed):** "JetBrains Mono" — for any code or data references

Scale:
- Hero headline: 56px / 64px line-height (desktop), 36px mobile
- Section headlines: 40px / 48px (desktop), 28px mobile
- Sub-headlines: 24px / 32px
- Body: 16px / 26px (generous line height for readability)
- Small/caption: 14px / 20px
- Nav links: 15px / weight 500

### Spacing

- Section padding: 96px vertical (desktop), 64px mobile
- Between headline and body: 16-24px
- Between sections: 1px border or subtle background color shift
- Card padding: 24-32px
- Grid gap: 24-32px
- Max content width: 1200px, centered

### Components

**Primary button:**
```
Background: #7C3AED
Text: white
Padding: 14px 28px
Border-radius: 8px
Font-weight: 500
Font-size: 15px
Hover: #6D28D9 with slight scale(1.02) transition
```

**Secondary button:**
```
Background: transparent
Border: 1px solid #E5E7EB
Text: #111827
Same padding/radius as primary
Hover: background #F9FAFB
```

**Cards:**
```
Background: white
Border: 1px solid #E5E7EB
Border-radius: 12px
Padding: 24px
No shadow (or very subtle: 0 1px 3px rgba(0,0,0,0.04))
```

**Logo bar:**
```
Grayscale logos, ~32px height
Horizontal scroll or flex wrap
Opacity 0.6, hover 1.0
```

---

## Site Structure

### Pages to build (priority order)

1. **Homepage** (build first — most detailed spec below)
2. **Product** (single page with all features)
3. **Contact / Book a Demo** (simple form, no Calendly)

Future pages (don't build yet):
- Integrations (dedicated page)
- Individual feature pages
- Solutions by use case
- Blog
- About / Team
- Case studies
- Pricing

### Navigation

Top nav bar, sticky on scroll, white background with bottom border.

Left: Reparo logo
Center/Right: Product | Contact
Far right: "Book a demo" button (primary style)

Mobile: Hamburger menu, same links.

---

## Page Spec: Homepage

### Section 1: Hero

**Layout:** Centered text, full width, generous top padding (120px desktop, 80px mobile).

**Headline:** "Your supply chain runs on spreadsheets. It's time to run it on AI."

**Subline:**
"Reparo gives CPG brands real-time inventory visibility, AI-driven replenishment, and automated purchase orders — across every warehouse and channel."

**CTAs:**
- Primary: "Book a 30-minute demo" → links to /contact
- Secondary: "See how it works" → scrolls to product section or links to /product

**Visual:** Below the CTAs, show a product screenshot or a clean mockup of the Reparo dashboard. This should be a high-quality image/screenshot — it's the first impression of your product. If no screenshot is available yet, use a placeholder with a clean browser mockup frame.

---

### Section 2: Logo Bar (Social Proof)

**Layout:** Horizontal row of customer logos, centered.

**Intro text (above logos):** "Trusted by fast-growing brands"

**Customer logos (placeholders — actual logo files to be added later):**
- Mokobara
- Koparo
- (Add more customer logos as they come)

Style: Grayscale, subtle, small (32px height). Scrolling animation optional.

---

### Section 3: Problem Statement

**Layout:** Three-column grid (stacks on mobile). Each card has an icon/emoji area, a stat or pain point, and a one-line description.

**Section headline:** "Your inventory challenges are costing you"

**Card 1:**
- Icon: Warning/alert
- Headline: "Stockouts = lost revenue"
- Description: "Out-of-stock on any channel means lost sales you can't recover. Customers switch brands instantly."

**Card 2:**
- Icon: Stack/layers
- Headline: "Overstocks drain cash"
- Description: "Rising warehousing costs and interest rates make excess inventory more expensive to hold every month."

**Card 3:**
- Icon: Table/spreadsheet
- Headline: "Excel doesn't scale"
- Description: "Multiple data sources, manual PO creation, copy-pasting between sheets — your team spends hours on work that should be automated."

---

### Section 4: Product Overview

**Section headline:** "One platform for your entire supply chain"
**Section subline:** "From inventory tracking to purchase orders — Reparo replaces the tools and spreadsheets you're duct-taping together."

**Layout:** Alternating left-right sections (image + text), similar to how Tines showcases Storyboard, Cases, and Workbench.

**Feature 1: Inventory Visibility**
- Headline: "Real-time stock across every warehouse and channel"
- Description: "See stock-on-hand across all warehouses, channel stores, and in-transit inventory from purchase orders — in one view. No more juggling spreadsheets and warehouse portals."
- Visual: Screenshot/mockup of inventory dashboard

**Feature 2: AI-Powered Replenishment**
- Headline: "Know what to order, when, and from whom"
- Description: "Reparo's AI agent analyzes your inventory levels, lead times, and demand patterns to recommend exactly what to reorder. It automatically splits quantities across vendors based on MOQ, pricing, and past performance."
- Visual: Screenshot/mockup of replenishment recommendations

**Feature 3: Purchase Order Management**
- Headline: "POs from creation to GRN, fully automated"
- Description: "End-to-end purchase order lifecycle — create POs, track shipments, confirm goods received. Syncs automatically with your warehouse systems."
- Visual: Screenshot/mockup of PO management screen

**Feature 4: Smart Alerts**
- Headline: "Set alerts in plain English"
- Description: "Tell Reparo what matters: 'Alert me when any SKU drops below 3 days of cover on Amazon.' No workflow builders, no complex rules — just describe what you need in natural language."
- Visual: Screenshot/mockup of alert configuration

**Feature 5: Stock Rebalancing**
- Headline: "Optimize stock across your warehouse network"
- Description: "Get recommendations to redistribute inventory across warehouses so you're never overstocked in one location and sold out in another."
- Visual: Screenshot/mockup of rebalancing view

**Feature 6: Vendor Management**
- Headline: "Score and track every supplier"
- Description: "Vendor scorecards tracking lead time adherence, fill rates, and on-time delivery. Configure lane-based lead times per origin-destination pair."
- Visual: Screenshot/mockup of vendor scorecard

---

### Section 5: How It Works (simple 3-step)

**Layout:** Horizontal 3-step flow with numbered circles and connecting lines.

1. **Connect your data** — "Link your warehouse system, e-commerce channels, and existing tools. We integrate with Shopify, Amazon, EasyEcom, Unicommerce, and more."
2. **Get AI recommendations** — "Reparo analyzes your inventory, demand, and supplier data to tell you exactly what to order and where to move stock."
3. **Execute with one click** — "Generate POs, allocate across vendors, and track fulfillment — all from one platform."

---

### Section 6: Integrations

**Section headline:** "Works with the tools you already use"

**Layout:** Grid of integration logos with names below each.

**Integrations list (global-first ordering):**
- Shopify (e-commerce)
- Amazon (marketplace)
- Google Sheets (data import)
- EasyEcom (warehouse management)
- Unicommerce (warehouse management)
- Blinkit (quick commerce)
- Swiggy Instamart (quick commerce)
- Zepto (quick commerce)
- POS Systems (retail data)

No CTA link — integrations page will be built later.

---

### Section 7: Metrics / Results (Social Proof)

**Layout:** 3 metric cards in a row, large numbers with descriptions.

**Metrics:**

- "20%" → "Reduction in stockout rate"
- "8 hrs/week" → "Saved on manual replenishment and vendor allocation"
- "95%+" → "Fill rate improvement"

Note: If these are aspirational/projected, frame them accordingly or replace with qualitative proof like a testimonial quote.

---

### Section 8: Final CTA

**Layout:** Full-width section, centered text, light background (surface color).

**Headline:** "Ready to stop managing inventory in spreadsheets?"
**Subline:** "See how Reparo can automate your supply chain in a 30-minute demo."
**CTA button:** "Book a 30-minute demo" (primary button, large)

---

### Footer

**Layout:** 4-column grid

**Column 1:** Reparo logo + one-line tagline ("AI-powered supply chain for CPG brands")
**Column 2:** Product — Inventory Visibility, Replenishment, PO Management, Alerts, Rebalancing
**Column 3:** Company — About, Contact, Blog (coming soon)
**Column 4:** Connect — Email, LinkedIn, Twitter/X

**Bottom bar:** "© 2025 Reparo. All rights reserved." + Privacy Policy + Terms of Service links (content for Privacy Policy and Terms of Service can be referenced from the existing reparo.co.in website)

---

## Page Spec: Product Page

Single long-scroll page with all features in detail. Each feature gets its own section with:
- Headline
- 2-3 paragraph description
- Screenshot/mockup
- Key capabilities as a short list (3-4 items max)

Features to cover (in order):
1. Inventory Visibility
2. Demand Forecasting
3. AI-Powered Replenishment
4. Purchase Order Management
5. Vendor Management & Scorecards
6. Stock Rebalancing
7. Smart Alerts
8. Retail Distribution

End with a CTA section identical to homepage Section 8.

---

## Page Spec: Contact / Book a Demo

**Layout:** Split — left side has headline + selling points, right side has a simple contact form.

**Left side:**
- Headline: "See Reparo in action"
- Subline: "Book a 30-minute demo and see how Reparo can automate your supply chain."
- 3 quick bullets:
  - "Personalized walkthrough of the platform"
  - "See how it works with your specific channels and tools"
  - "Talk to our team about your supply chain challenges"

**Right side:**
- Form fields: Name, Email, Company, Annual revenue range (dropdown), Message (optional)
- Submit button: "Book my demo"

---

## SEO & Meta

**Homepage title:** "Reparo — AI-Powered Supply Chain Management for CPG Brands"
**Homepage description:** "Real-time inventory visibility, AI-driven replenishment, and automated purchase orders for CPG brands selling across e-commerce, marketplaces, and retail."

**OG Image:** Create a clean branded card with Reparo logo + tagline for social sharing.

---

## Technical Notes

- Use Next.js App Router (app/ directory)
- Tailwind CSS for styling
- All pages should be static (no server components needed for a marketing site)
- Mobile-first responsive design
- Add Google Analytics / Plausible analytics placeholder
- Ensure all images have alt text
- Use next/image for optimized image loading
- Smooth scroll behavior for anchor links
- This is a standalone marketing website repo — completely separate from the Diagon-Alley product repo

### Technical SEO Optimization

This site must be optimized for search engine performance. Implement the following:

- **Core Web Vitals:** Target LCP < 2.5s, FID < 100ms, CLS < 0.1. Use Lighthouse to verify.
- **Static generation:** All pages should be statically generated at build time (next export / static output mode). No server-side rendering needed.
- **Font optimization:** Use next/font to self-host fonts (eliminates render-blocking external requests). Preload critical fonts. Use `font-display: swap`.
- **Image optimization:** Use next/image with WebP/AVIF format, proper width/height attributes, lazy loading for below-fold images, eager loading for hero image.
- **Metadata:** Every page must have unique `<title>`, `<meta name="description">`, Open Graph tags (og:title, og:description, og:image, og:url), and Twitter card meta tags.
- **Structured data:** Add Organization schema (JSON-LD) on the homepage with company name, logo, URL, and social links.
- **Sitemap:** Auto-generate sitemap.xml using next-sitemap or equivalent.
- **Robots.txt:** Include proper robots.txt allowing all crawlers, pointing to sitemap.
- **Canonical URLs:** Every page must have a `<link rel="canonical">` tag.
- **Heading hierarchy:** Strict H1 → H2 → H3 hierarchy on every page. One H1 per page only.
- **Performance:** Minimize JavaScript bundle size. No unnecessary client-side JS for a marketing site. Use static HTML wherever possible.
- **Accessibility:** Proper alt text, ARIA labels on interactive elements, keyboard navigable, sufficient color contrast (WCAG AA minimum).

---

## Reference

- **Design inspiration:** https://www.tines.com/ (primary), https://www.rillet.com/ (secondary — note the purple color scheme used by both)
- **Product repo:** Diagon-Alley (completely separate repo — do NOT touch, modify, or reference code from it. This marketing website is its own standalone project.)
- **Existing website:** https://reparo.co.in/ (current Framer site — reference for Privacy Policy and Terms of Service content only)
- **Domain:** reparo.co.in (will be pointed to Vercel after deployment)
- **Current customers:** Mokobara, Koparo (logo files to be provided later — use text placeholders for now)
