# Samantha Joe Fitness website: build notes

Next.js 16 + Tailwind 4, same stack and patterns as ironladyrules / yr-firearms / southern-tree-service. `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`.
All client facts live in `src/data/site.ts`. 60 static pages. Look (redesigned 2026-12-09 to match the original samanthajoefitness.com): light grey page (#eee), white rounded panels, Plus Jakarta Sans headings, sky-blue buttons (#8ed1fc), navy footer (#001b40). Home page copies the old site block for block (hero with centred logo, menu under the hero, intro video + 4 offers, mission, Josh DeMelo quote, Frankie, gym tour video), then extra SEO sections in the same style. Inner page sections use `.sec-panel`. Tokens are in `src/app/globals.css` (old names `ember`/`volt`/`cream` now map to navy/sky/grey). Header logo is the white PNG with a CSS invert.

## Structure
- Utility bar (ember): Contact Us, Our Blog, Results | rotating line | Service Areas, FAQ. Main nav: Coaching (dropdown), 12-Week Challenge, Fascial Stretch, About (dropdown), Apply Now.
- Home, Services hub + 8 service pages, /challenge (New Year challenge), About (+ Team, Credentials, Philosophy, Studio), Results, Blog (10 posts), FAQ, Apply, Contact, Service Areas hub + 23 town pages (in person within 45 km of DeMelo Fitness, else online), Privacy, Terms, Site Map.
- Every page: unique title/description, canonical, FAQ block with newsletter box, breadcrumbs, JSON-LD, photo banner + CTA band. sitemap.xml and robots.txt generated.

## Sources
Client questionnaire (Google Doc "Samantha Joe Fitness | Website Questionnaire"), current WordPress.com site (samanthajoefitness.com: Josh DeMelo quote, Frankie Joe, 4 photos pulled from it), Drive folder "SJF" (only two NY ad videos found so far).

## Needs client / follow-up before launch
1. **Challenge Summary for Marketing** (claude.ai artifact shared in chat): not readable from here (needs sign-in). "The New Year Lock-In" name is taken from the file title in the screenshot. Confirm name, price tiers, cap, lesson day (questionnaire says Sunday for the challenge and Monday for coaching).
2. **Price lists**: "SJF Price List" and "Maria's Price List" were links that did not come through. Pricing on the site uses the figures typed in the questionnaire (from $90/session, $60 partner, $300/mo or $999, $1,350 hybrid, $99/$150 plans, $210 workshop, $597/$497 challenge). Confirm "starting at" is okay to publish.
3. **Photos/video**: only 4 photos (from the old site) are used. Drive "Raw Photos", "Cover Photos", "B-Roll" returned nothing. The edited NY ad (compressed to 540x960, 28 s, 17 MB with macOS `avconvert`; the 1080x1920 52 MB original is in Drive) is in `public/videos/ny-ad.mp4` with a poster, shown on home and /challenge via `AdVideo`. Copied from the Google Drive desktop folder (`~/Library/CloudStorage/GoogleDrive-.../Shared drives/Clients/SJF`). Still worth hosting on Mux/YouTube/Cloudflare Stream before launch for streaming and adaptive quality. The unedited version stays in Drive. Logos: 2 black + 2 white were "attached" to the questionnaire; only the white one was available.
4. Forms: `ApplyForm` posts to `/api/apply` (Resend, needs `RESEND_API_KEY`, optional `APPLY_TO`/`APPLY_FROM`) and falls back to the visitor's email app. Set `GHL_FORM_ID` in `src/data/site.ts` when the GoHighLevel embed arrives and it switches automatically. Newsletter box under every FAQ opens the email app (connect to GHL).
5. Domain: `SITE_URL` assumes www.samanthajoefitness.com. Currently WordPress.com; confirm who owns it and where it is registered.
6. Contact: gmail address is a placeholder until samantha@samanthajoefitness.com exists. Add postal code for 275 Colborne St. No Google Business Profile yet (set one up, name = Samantha Joe Fitness).
7. Team: Maria and Krystal bios, photos, last names, certifications. Maria's own price list.
8. Testimonials: only Josh DeMelo's quote (from the old site) and "Jenn, challenge winner" (need written permission, photos). Sam says reviews are throughout her Instagram, so send screenshots.
9. Service areas: London, Komoka, Arva confirmed; other towns inferred. In-person radius (45 km) is an assumption.
10. FST pricing is "in progress"; page says ask Sam. Certification years missing.
11. All blog and page copy is DRAFT from her questionnaire answers for Sam to review (nutrition/training advice must be hers). Privacy and Terms are drafts needing legal review.
12. Booking/payments: she wants one platform for booking, client tracking and Stripe payments. GHL (same as NewLife) can do it. Calendly is not used.
13. Upgraded to Next 16.5.1 + React 19.3.1 on 2026-12-09 to clear the dev overlay security advisory (`next upgrade --agent=security` fails here because it uses npm; upgrade with `pnpm add next@<v> eslint-config-next@<v>` and update the versions in `pnpm-workspace.yaml` minimumReleaseAgeExclude).
14. Not built (not in the brief): Free Resources/calculator, articles section, client login/community, YouTube. Add if wanted.

## Meta tracking (2026-12-15)
`src/components/MetaPixel.tsx`, loaded in the root layout: pixel 3397112167137860 ("Samantha Joe Fitness Pixel", ad account 239299157178145). Sends PageView on every page, Lead when the GHL form reports success, Contact on phone taps; live domain only. Keep the Facebook Pixel ID in the GHL form settings empty, or leads count twice.
