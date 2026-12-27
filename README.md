# alebar-js.github.io

Alejandro Barnola's portfolio, live at [alebar-js.vercel.app](https://alebar-js.vercel.app).

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. Before pushing, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Where things are

- `lib/content.ts`: all jobs, projects, skills and contact links
- `app/page.tsx`: page layout
- `app/globals.css`: light and dark colors, fonts
- `components/HeroScene.tsx`: hero parallax and draggable logos
- `components/Parallax.tsx`: scroll parallax for any element
- `components/ProjectDeck.tsx`: swipeable project cards

The Courtify screenshots in `public/` use sample data. Don't replace them with
screenshots that show real clubs or players.
