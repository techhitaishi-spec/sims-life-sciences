# SIMS College of Life Sciences

Website for SIMS College of Life Sciences, Guntur. Built with Next.js, React and plain CSS. It is a separate project: nothing here changes the other SIMS college websites.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Vercel needs no special settings.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, menu | `src/data/site.ts` |
| Courses, eligibility, subjects, careers | `src/data/courses.ts` |
| Photo captions | `src/data/photo-catalog.json` |
| Page text | `src/app/<page>/page.tsx` |
| Colours, fonts and text sizes | top of `src/styles/base.css` |
| How the DNA is drawn | `src/lib/helix.ts` |
| Turning helixes, DNA copying, name in DNA | `HelixStage.tsx`, `Replication.tsx`, `NameInDna.tsx` in `src/components` |

## Photos

Site photos were copied from the college's own photo folder. The originals are not stored here. To add one, list it in `photo-catalog.json` and run `npm run photos -- /path/to/originals`.

The DNA made of photos on the home page uses 100 small squares, listed in `scripts/mosaic.json` and packed by `npm run mosaic -- /path/to/originals`. The messages in front of it are `says` in `src/app/page.tsx`; use student quotes there only when they are real and the student has agreed.

## Enquiry forms

Forms check every field. To deliver them by email, set the values from `.env.example` in Vercel (Settings, Environment Variables). Until then the visitor is told plainly that nothing was sent, and is offered a ready-written email instead.

## Checks

```bash
npm run typecheck
```

```bash
npm run test:site -- http://localhost:3000
```
