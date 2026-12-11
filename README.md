# rieck.ai

Sitet for Rieck, AI-rådgivning i Kalundborg. Astro, statisk, hostet på Netlify.

- `npm run dev` lokal udvikling, `npm run build` bygger til `dist/`.
- Branchesider: tilføj en branche i `src/data/brancher.ts`, så laves `/ai-til/<slug>/` automatisk og kommer i footer og sitemap.
- Booking: `src/pages/book.astro` er en Netlify-formular (`book`). Henvendelser ses i Netlify under Forms. `?branche=<slug>` vælger branchen på forhånd, og `utm_*` gemmes i feltet `kilde`.
- Design: fjord #1B3A44 og kalk #F4F4F1 bærer, tegl #B5452B (tegl lys #E07A5A på fjord) kun til det, man kan klikke på. Archivo + Inter, selvhostet via Fontsource. Alle links understreget.
- Eksempler på branchesider er tænkte eksempler og skal stå mærket sådan. Aldrig "cases".

Mangler før lancering: rigtige fotos af Mikael (felterne `data-picture-slot`).
