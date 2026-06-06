# Output

Output is a Next.js + Sanity site for `Output`, the student newspaper at the Department of Informatics at UiO.

The site is written in TypeScript and uses the App Router. Content lives in Sanity, and each `utgave` can be opened in a PDF viewer with a desktop flipbook mode and a mobile scroll mode.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Sanity Studio
- `pdfjs-dist`, `react-pdf`, and `react-pageflip` for PDF reading

## Main routes

- `/` shows the newest issue plus a grid of recent issues
- `/utgaver` lists issues
- `/utgaver/[slug]` opens an issue PDF
- `/redaksjonen` shows the editorial page
- `/intern` shows the intern recruitment page
- `/vedtekter` shows the bylaws page
- `/projects` lists projects
- `/sanity` opens the embedded Sanity Studio

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create a local env file:

```bash
cp .env.example .env
```

3. Fill in the Sanity values in `.env`.

4. Start the dev server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

These are the variables the app currently expects:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity project id used by the site and Studio |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Sanity dataset, usually `production` |
| `SANITY_API_VERSION` | Yes | Sanity API version, currently `2025-01-01` |
| `SANITY_READ_TOKEN` | Optional | Read token for private datasets or protected content |

## Content model

Sanity schemas live in `sanity/schemas/` and currently include:

- `utgave`
- `project`
- `aboutPage`
- `internPage`
- `redaksjonenPage`
- `vedtekterPage`
- `homePage`
- `footer`
- `employee`

## Project structure

```text
app/
  (site)/                Public-facing pages
  (studio)/sanity/       Embedded Sanity Studio
components/              Shared UI components
lib/                     Sanity client, image helpers, and GROQ queries
public/                  Static assets and PDF viewer support files
sanity/                  Studio config, schemas, and custom structure
```

## Notes

- The repo includes bundled PDF viewer assets in `public/`.
- `.gitattributes` marks those vendor files as `linguist-vendored` so GitHub language stats better reflect the TypeScript app code.
- The root layout uses `revalidate = 10`, so published content is refreshed regularly without a full rebuild.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
