# Project memory

## Product intent & audience

- Single-page marketing website for Singh Homeopathic Clinic, Ludhiana (Dr. Devinder Singh, BHMS (Pb), 21+ yrs experience).
- Audience: local patients in Ludhiana seeking homeopathic consultation; site must look like a real private healthcare clinic, client-presentable.
- Sections: header, hero + trust bar, About doctor, Treatments (6 areas), Why Choose Us, Timings, Location (Maps embed), Contact, Footer, mobile sticky CTA bar.
- Contact actions: tel:+911612425853; WhatsApp via wa.me/911612425853 is **unverified** — rendered with "pending verification" labels; directions use Google Maps plus-code links.
- No fake booking backend, no appointment confirmation system, no invented ratings/testimonials/cure claims.

## Brand personality & voice

- Professional, trustworthy, calm healthcare tone.
- Strict compliance style: disclaimers ("no cure claims", "information does not replace medical consultation"), no fabricated doctor portrait or credentials beyond stated BHMS (Pb) / 21 years.

## Visual design & UX direction

- Palette: navy blue headings, white cards on light-blue section backgrounds, deep navy gradient contact section; subtle blue accents.
- Cards: white, rounded corners, soft blue borders, small hover elevation, equal heights.
- Icons: navy line icons (lucide-react) — Clock, Calendar, MapPin, specialty icons.
- Imagery: bright, premium healthcare stock (Pexels), natural daylight, consistent style; real dimensions/aspect ratios, object-cover, lazy-load below fold; placeholder photo clearly labelled instead of fake doctor portrait.
- Layout: two-column Why Choose Us (image left, 4 benefit cards right), timings card with session separation, responsive map container.
- Mobile-first: sticky bottom bar (Call Now / WhatsApp) hidden on desktop with spacer padding; hamburger dropdown closing on select, outside tap, Escape; tested 360–1440px, no horizontal scroll.
- Accessibility/SEO: semantic HTML, smooth scroll, focus-visible styles, keyboard nav, one H1, LocalBusiness + Physician structured data, OG tags, canonical drdevindersingh.com, NAP consistency (0161-2425853, New Model Town, Kochar Market, Ludhiana).

## Decisions, constraints & rationale

- Real Pexels photos with verified URLs, descriptive alt text, lazy loading to avoid broken images and CLS.
- WhatsApp kept functional but labelled unverified (on-screen + aria labels) so it's easy to strip once confirmed.
- Structured data limited to verified facts (clinic info, stated credentials, opening hours).
- Production build verified clean (no TS/console errors).

## Open questions & assumptions

- WhatsApp number needs independent verification by the clinic before labels are removed.
- Address uses a plus-code (VRXQ+3G5); assume canonical for Maps embed/directions.
- © 2026 copyright year as specified; confirm at launch.