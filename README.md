# Opheliaeatsbooks

A literary blog: book reviews rated in candles, short stories in parts, essays, and a tutoring page.
Built with Next.js (App Router), TypeScript and Tailwind CSS, and ready for Vercel.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first start needs an internet connection, because Next.js downloads the
fonts from Google and then serves them from your own site.

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Runs the site while you work on it    |
| `npm run build`     | Builds the real site, as Vercel will  |
| `npm start`         | Runs the built site                   |
| `npm run lint`      | Checks the code with ESLint           |
| `npm run typecheck` | Checks the types                      |

## Before you publish

- [ ] Replace or approve the sample writing in `src/data`. The reviews, ratings, stories, essays and margin
      notes are drafts, written in the voice of "Ophelia".
- [ ] Read `src/app/tutoring/page.tsx`. The degree and the year of teaching come from the brief. The teaching
      approach and the list of lesson topics are suggestions, so change whatever isn't true.
- [ ] Set `NEXT_PUBLIC_PREPLY_URL` to the Preply profile. Until then the buttons open preply.com.
- [ ] Read `src/app/disclosure/page.tsx` and remove anything that doesn't apply, such as the Amazon line if
      there is no Amazon Associates account.
- [ ] Change the author's name in `src/lib/site.ts` if "Ophelia" isn't the name to sign with.

## Put it on Vercel

1. Create an empty repository on GitHub and push this folder to it:

   ```bash
   git add .
   git commit -m "Opheliaeatsbooks"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/opheliaeatsbooks.git
   git push -u origin main
   ```

2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel recognises Next.js, so leave the
   build settings alone and press **Deploy**.
3. In **Settings > Environment Variables**, add the values you need from the table below, then redeploy.
   Values that start with `NEXT_PUBLIC_` are built into the pages, so they only change on a new deploy.
4. In **Settings > Domains**, add your domain, and set `NEXT_PUBLIC_SITE_URL` to match it.

After that, every push to `main` updates the site.

## Environment variables

All of them are optional. For local work, copy `.env.example` to `.env.local`.

| Variable | What it is for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your address, such as `https://www.example.com`. Used in the sitemap, canonical links and share cards. Vercel's own address is used if this is empty. |
| `NEXT_PUBLIC_PREPLY_URL` | Where every "Book a lesson" button goes. |
| `NEXT_PUBLIC_AMAZON_TAG` | Amazon Associates tag, such as `name-20`. |
| `NEXT_PUBLIC_BOOKSHOP_ID` | Bookshop.org affiliate number. |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher ID, such as `ca-pub-123…`. |
| `NEXT_PUBLIC_ADSENSE_SLOT_BANNER`, `_SIDEBAR`, `_IN_ARTICLE` | One ad unit ID for each position. |
| `NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS` | `true` shows the empty ad frames on a deployed preview. |
| `NEWSLETTER_PROVIDER` | `resend`, `kit` or `beehiiv`. |
| `RESEND_API_KEY`, `RESEND_SEGMENT_ID` | For Resend. The segment is optional. |
| `KIT_API_KEY`, `KIT_FORM_ID` | For Kit, formerly ConvertKit. Use a v4 key. The form is optional. |
| `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID` | For beehiiv. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Shared vote counts. Vercel adds these when you connect Upstash Redis from its Marketplace. |

## Add your own writing

Everything published lives in `src/data`. Copy an existing entry, change it, and save. The home page, archive,
sitemap, share card and filters pick it up by themselves. The newest review or story opens the home page.

- **A review**: `src/data/reviews.ts`. `rating` runs from 0 to 5, and halves show as a low flame. The cover is
  drawn from `cover`: a cloth colour, a foil colour and one of the stamped designs in `src/components/cover.tsx`.
- **A story**: `src/data/stories.ts`. Each item in `chapters` is a part. Put the cover painting in `public/art`.
- **An essay**: `src/data/articles.ts`. `writingSample: true` also lists it on the tutoring page.
- **Reading lists on the home page**: `curatedShelves` in `src/data/shelves.ts`.

Put `*asterisks*` around words for italics. In `marginNotes`, `paragraph` counts from 0.

Pages read content only through `src/data/index.ts`, so moving to MDX, Sanity or Supabase means changing that
one file.

## How things behave

- **Votes** are saved in the reader's browser at once. Connect Upstash Redis and the same button also keeps
  a shared total: one vote for each browser, with a limit on how fast one address can vote.
- **Margin notes and reader ratings** stay in the reader's own browser. Making notes public would need a
  database, moderation and spam protection, so that is left as a decision for you.
- **Advertisements** show nothing until AdSense is set up. In development you see empty frames of the exact
  size, so the page never jumps when an ad loads. For a sponsor you deal with directly, put their content inside
  `<AdSlot variant="banner">…</AdSlot>` and it is labelled "Sponsored". `/ads.txt` is written for you.
  If you have readers in the UK or Europe, turn on Google's consent message in AdSense before showing ads there.
- **The newsletter form** says plainly that sign-ups are closed until a provider is connected, so no address is
  ever lost without the reader knowing.

## Where things are

```
src/
  app/                     pages, API routes, sitemap, robots, share cards
    page.tsx               home
    reviews/  stories/  essays/  tutoring/  newsletter/  disclosure/
    api/votes/  api/newsletter/
    globals.css            colours, type, candles, covers, parchment
  components/
    candle-rating.tsx      the five candles, read-only or choosable
    flame.tsx              the flame they share with the home page painting
    hero.tsx               the painting whose candle can be put out
    reader.tsx             paragraphs, margin notes and the notes drawer
    reading-bar.tsx        Parchment Mode switch and vote button
    chapter-page.tsx       one part of a story
    ad-slot.tsx  affiliate-book-card.tsx  newsletter-dispatch.tsx  cover.tsx  flower.tsx
  data/                    all the writing, and the types that describe it
  lib/                     site settings, storage, votes, newsletter providers
public/art/                paintings
```

## Credits

The paintings, flowers and book covers were made for this site. Fonts: Cinzel, EB Garamond and Spectral, all
under the SIL Open Font License.
