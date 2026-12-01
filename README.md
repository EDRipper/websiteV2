# euans.life

Personal site. Astro, no framework JS, no client dependencies.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # static output in dist/ (Vercel picks Astro up automatically)

Words live in `src/data/content.ts`. Each project's little drawing is in
`src/components/Doodle.astro` (the live ones are in `src/scripts/doodles.ts`).
