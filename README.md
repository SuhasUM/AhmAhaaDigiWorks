# AHM AHAA DIGI WORKS

Next.js App Router / TypeScript agency website with Three.js hero, GSAP/Lenis motion, real client showcase and an eleven-person portrait gallery.

## Run

Node.js 20.9 or newer. `npm install`, then `npm run dev`. Production: `npm run build`, then `npm start`. Deploy as a Next.js project to a compatible host. No domain or hosting account is connected.

## Web3Forms enquiry setup

1. Obtain a Web3Forms access key for ahmahaadigiworksdigiworks@gmail.com.
2. Copy .env.example to .env.local and set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.
3. Set the same variable in production and rebuild/redeploy. This is a public form access key intended for browser use, not an SMTP password.
4. Submit a real enquiry after configuration and confirm delivery in the business inbox.

The form sends name, email, optional phone, brand, service, budget and message to https://api.web3forms.com/submit. It includes browser validation, a honeypot, duplicate-submit prevention while sending, timeout/error handling and an honest success state. No key is configured yet: submissions explain the setup state and offer email/WhatsApp, without pretending delivery succeeded. No test enquiries have been sent externally. The old Resend backend is removed.

Web3Forms guide: https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form

## Edit content

- src/lib/content.ts: Bengaluru, business contact, four services and process.
- src/lib/people.ts: eleven team members and eight active clients, including each Instagram URL/handle and image mapping.
- src/components/Team.tsx: cinematic portrait stage with four reveal treatments, all-eleven roster selection and an optional play/pause crew showreel. Reduced motion disables reveal animations.
- src/components/Clients.tsx: client artwork and food/healthcare filtering.
- src/components/AttentionEngine.tsx / EngineScene.tsx: interactive 3D objects for the four services; light fallback for mobile and reduced motion.
- The AHAA typography interlude and process discs use CSS 3D transforms; scroll motion is in Motion.tsx.
- src/components/Enquiry.tsx: Web3Forms form and delivery feedback.
- src/components/Agency.tsx: overall page and editorial copy.
- src/components/SparkScene.tsx / src/shaders/: interactive golden hero.
- src/app/globals.css: responsive styles.
- src/app/layout.tsx: SEO and Organization JSON-LD with Bengaluru address.

Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin before building for canonical URLs, sharing metadata and sitemap.

## Asset provenance

Team names, roles, nicknames, portrait cut-outs and agency logo were extracted from the supplied Team Intro.pdf. Portraits retain the supplied appearance; transparent bounds were trimmed and files converted to WebP. Founder name order was verified visually as Yogaraj Nandakumar.

Client imagery and profile identities were downloaded from the public Instagram profiles supplied by the owner. All eight were reviewed. See preview/client-research.json for the review record. The website links to each original Instagram profile. Profile descriptions are concise identity summaries, not claimed campaign results. No follower metrics, invented testimonials or results are presented.

Local assets are under public/assets/team and public/assets/clients. Replacing imagery requires no live Instagram API or expiring CDN dependency. Some source profile portraits are low resolution; higher-quality originals can replace them at the same paths later.

The previous out/ directory and static-hosting.zip are old static snapshots. They do not contain the current website; use the active Next.js source/build.

## Latest experience redesign
The service plus/accordion concept is removed. ServiceWorlds.tsx presents every service and deliverable openly, with enquiry links. IdeaJourney.tsx replaces the former four-column process with illustrated radar, strategy, design and launch scenes. Crew selection is keyboard accessible; playback is opt-in and pausable.

## Cinematic edition
The directory roster and showreel have been replaced by eleven vertical portrait chapters. Team.tsx uses intersection-driven iris, slice, light and depth entrances, a compact chapter index and a final composed all-crew portrait. Every person remains in semantic document flow; normal vertical scrolling is preserved. The finale’s people link back to their individual chapters.
Atmosphere.tsx renders a low-resolution custom WebGL light field at a capped ~25fps, pauses drawing while the tab is hidden, and cleans up its resources. Reduced-motion mode disables it. Services remain fully expanded, with no plus accordion. Client, process, contact and footer staging now share the dark-and-gold direction. Web3Forms still needs its public access key before delivery works.
