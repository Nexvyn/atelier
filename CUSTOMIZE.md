# Make it yours

This is a base structure, not a finished site. Swap in your content, then add your own taste: change the type, colours, layout and motion until it feels like you. Don't ship it as it is.

Everything personal lives in a few files.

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

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # make sure it builds before you deploy
```

Share images are at `/opengraph-image` and `/blog/<slug>/opengraph-image`. Open them in the browser to check them.

## Or ask an AI to do it

Paste this into your AI coding assistant from the project folder, and fill in your details:

```
This is a Next.js portfolio. Replace the owner's content with mine.

Edit only these:
- src/content/site.ts: name, role, url, description, intro, email, twitterHandle, links
- src/content/projects.ts: my projects
- src/content/work.ts: my work history
- src/content/posts/: remove the sample post, add mine if I give you one
- src/app/layout.tsx: the keywords list
- public/projects, public/logos, public/blog: replace the images with the ones I give you

Only swap the content for now; I'll change the design myself afterwards.
Use pnpm. Run `pnpm build` at the end and fix any errors.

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
