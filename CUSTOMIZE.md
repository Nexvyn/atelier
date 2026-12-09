# Make it yours

This is a base structure, not a finished site. Swap in your content, then add your own taste: change the type, colours, layout and motion until it feels like you. Don't ship it as it is.

**Remove all of my content before you publish.** My name, intro, projects, work history, blog post, logos, screenshots and icons are mine, not part of the template. Replace every one of them with yours.

Everything personal lives in a few files.

## Photos and assets to delete

Every one of these is mine. Delete them and add your own:

| File | What it is |
|---|---|
| `public/projects/kudos.webp`, `nexvyn-ui.webp`, `runeicons.webp`, `rynix-studio.webp` | Project screenshots |
| `public/logos/nexvyn-ui.svg`, `runeicons.svg` | Work experience logos |
| `public/blog/dont-wait-for-the-slide.webp` | Blog post cover |
| `src/app/favicon.ico` | Browser tab icon |
| `public/icons/icon-32.png`, `icon-180.png`, `icon-192.png`, `icon-512.png` | App and home screen icons |
| `.github/screenshot.webp` | The README screenshot |

`src/assets/og/geist-400.ttf` is the Geist font used for share images. It's not mine, so you can keep it.

## 1. Your details

`src/content/site.ts`

- `name`, `role`: shown in the header, page titles and share images.
- `url`: your domain. Used for canonical links, the sitemap and share images.
- `description`: the one-line summary search engines and link previews show.
- `intro`: the paragraph at the top of the home page.
- `email`, `twitterHandle`.
- `links`: the links under "Elsewhere" (label and URL).

## 2. Projects

`src/content/projects.ts`

Each project has a `slug`, `name`, one-line `summary`, `url` and `image`. Put the screenshots in `public/projects/` (16:9 works best, WebP keeps them small).

## 3. Work experience

`src/content/work.ts`

Each entry has a `company`, `role`, `start`, `end`, `url`, an optional `logo` (an SVG in `public/logos/`), a screenshot `image` and a few `highlights`, which show when the row is opened.

## 4. Blog

`src/content/posts/`

- Each post is a file that exports a `post` (see `types.ts` for the shape). Add it to the list in `index.ts`.
- `cover` is optional. Put the image in `public/blog/`.
- Delete `dont-wait-for-the-slide.ts` and its cover once you have your own post.

## 5. Icons and search

- `src/app/favicon.ico` and `public/icons/` (32, 180, 192 and 512 px PNGs): your icon.
- `src/app/layout.tsx`: the `keywords` list.
- `src/app/manifest.ts`: colours, if you change the background.

## 6. License

The code is MIT. Keep the `LICENSE` file as it is, and add your own name if you publish your changes.

## Check it

Search the project for `nexvyn`, `runeicons`, `rynix` and `kudos`. Nothing should come up outside `LICENSE`.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # make sure it builds before you deploy
```

Share images are at `/opengraph-image` and `/blog/<slug>/opengraph-image`. Open them in the browser to check them.

## Or ask an AI to do it

Paste this into your AI coding assistant from the project folder, and fill in your details:

```
This is a Next.js portfolio built on someone else's base structure.
Remove ALL of the original owner's content (Nexvyn): name, intro, projects,
work history, blog post, logos, screenshots and icons. Replace it with mine.

Edit only these:
- src/content/site.ts: name, role, url, description, intro, email, twitterHandle, links
- src/content/projects.ts: my projects
- src/content/work.ts: my work history
- src/content/posts/: remove the sample post, add mine if I give you one
- src/app/layout.tsx: the keywords list
- Delete ALL of the owner's photos and assets, and add the ones I give you:
  public/projects/*.webp (project screenshots), public/logos/*.svg (work logos),
  public/blog/*.webp (post cover), src/app/favicon.ico and public/icons/*.png
  (icons: 32, 180, 192, 512 px), .github/screenshot.webp (README screenshot).
  Keep src/assets/og/geist-400.ttf (a font, not the owner's).
- README.md: rewrite it for my portfolio

Only swap the content for now; I'll change the design myself afterwards.
Use pnpm. At the end, search the project for "nexvyn", "runeicons", "rynix" and
"kudos" and remove anything left (except the LICENSE copyright line).
Then run `pnpm build` and fix any errors.

My details:
- Name:
- Role:
- Website:
- Short description:
- Intro paragraph:
- Email:
- Links (label + URL):
- Projects (name, one line, URL, screenshot):
- Work (company, role, years, URL, logo, screenshot, 2-3 highlights):
```
