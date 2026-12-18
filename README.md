# Ivan Pokidyshev — portfolio

Portfolio site for the painter Ivan Pokidyshev (paintings in tempera and oil, and the *Light and Warmth* thermography project). Built with Next.js (App Router) and TypeScript.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

- `src/lib/works.ts` — all artwork data: titled works (each gets a page at `/works/<slug>`), the archive list, and the series.
- `src/app/` — pages: home, `/works`, `/works/[slug]`, `/light-and-warmth`, `/about`, `/contact`.
- `src/components/` — header, footer, archive grid with filters, lightbox, cards.
- `public/images/` — artwork images.

## Contact email

The contact page shows an Instagram link. To also show an email inquiry form, set the studio address:

```bash
NEXT_PUBLIC_CONTACT_EMAIL=studio@example.com
```

(in `.env.local`, or in the project's environment variables on Vercel).
