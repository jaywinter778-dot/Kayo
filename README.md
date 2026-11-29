# KAYO — Manga, Manhwa, Manhua & Novels

A premium digital publishing and reading platform. Design language adapted from the Santoni “Nocturno Experience” reference supplied by the owner: black / white / deep-red, huge serif display type, narrative cards, full-width illustrated panels, dramatic spacing — rebuilt as an original manga platform with its own branding and artwork.

## What is built

- **Homepage** — black cinematic hero, Featured, Trending, Editor's Picks, Latest, Completed, Novels, Creator CTA
- **Discovery** — Browse with type / genre / status / sort filters, Search (title, alt title, author, artist, genre, tag), Genres, Latest Updates
- **Series pages** — cover, alt titles, author/artist, genres/tags, rating/views, chapter list (newest/oldest), bookmark, favourite, start/continue reading
- **Three readers** (`/read/[slug]/[chapter]?mode=`)
  - **Cinematic** — vertical storytelling: hero / wide / tall / narrative-card / dialogue-bubble / red / black panels, varied proportions, scene transitions
  - **Classic** — page-by-page manga, RTL/LTR direction, page numbers
  - **Novel** — adjustable font size & line spacing, light/sepia/dark themes, table of contents, bookmarks
  - All modes: progress bar, progress saved (localStorage in demo, Supabase `reading_progress` when live), chapter select, prev/next, fullscreen, return to series
- **Auth** — register / login / logout / password recovery (demo-local via localStorage; Supabase Auth when keys are set). Demo admin: `owner@kayo.in` / `Kayo123`
- **Library** — continue reading, bookmarks, favourites, history
- **Admin** (`/admin`, admin role only) — overview + audit log, series publish/unpublish + add series, **Cinematic Editor** (add hero/wide/tall/image/narrative/dialogue/red/black blocks, edit text, reorder, live preview, save reusable layout), creator approval queue, settings
- **Creator Studio** (`/studio`) — submit original series with cover + bulk chapter-image upload, track submissions & readership, admin approval before publication
- **APIs** — `GET /api/health`, `GET /api/series?q&type&genre&status&sort`

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind 4 · Supabase PostgreSQL + Auth · Cloudflare R2 (storage) · Vercel hosting.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Go live (Supabase + R2)

1. Create a Supabase project. Run `supabase/migrations/001_init.sql` in the SQL Editor.
2. In Supabase → Authentication, enable Email auth. Create the owner account, then set its `profiles.role` to `admin`.
3. Create a Cloudflare R2 bucket `kayo-media` (public read for `covers/` and `chapters/`, signed uploads via an API route). See `docs/STORAGE.md` notes in `supabase/migrations` header and `.env.example`.
4. Copy `.env.example` to `.env.local` and fill in the keys. Never commit `.env.local`.
5. Deploy to Vercel: import the repo, set the same env vars, deploy. Or: `npx vercel --prod`.

## Testing checklist

- `npm run build` passes; `/`, `/browse`, `/series/nocturne-ink`, `/read/nocturne-ink/1?mode=cinematic`, `/read/nocturne-ink/1?mode=classic`, `/read/the-last-librarian/1?mode=novel`, `/admin`, `/studio`, `/api/health` all return 200.
- Cinematic reader: scroll through Chapter 1 of Nocturne Ink — narrative cards, speech bubble and red panel appear in order; progress bar advances.
- Novel reader: change font size, theme and bookmark; chapter navigation works.
- Admin: sign in as demo admin, open Cinematic Editor, add/reorder a block, preview, save layout.
- Mobile: hero, panels and reader controls fit a phone width; nav collapses to a menu.

## Honest limits (demo-local mode)

- Seed catalogue (24 original series) is in `src/lib/data.ts`; Supabase tables are defined but the app reads the seed until env keys are set.
- Cover and panel art is original generative SVG/CSS, not licensed manga pages. Real licensed chapter images upload through R2 in production.
- Auth is localStorage-backed in demo mode; switch to Supabase Auth by setting the env vars and wiring `src/lib/supabase.ts` (client is already a dependency).
