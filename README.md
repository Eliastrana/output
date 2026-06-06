# Output

Output er et nettsted bygget med Next.js og Sanity for `Output`, studentavisen ved Institutt for informatikk ved UiO.

Nettsiden er skrevet i TypeScript og bruker App Router. Innholdet hentes fra Sanity, og hver `utgave` kan åpnes i en PDF-viser med flipbook-visning på desktop og scrollevisning på mobil.

## Teknologistack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Sanity Studio
- `pdfjs-dist`, `react-pdf` og `react-pageflip` for PDF-lesing

## Viktige ruter

- `/` viser nyeste utgave og et rutenett med nyere utgaver
- `/utgaver` lister utgaver
- `/utgaver/[slug]` åpner PDF-en til en utgave
- `/redaksjonen` viser redaksjonssiden
- `/intern` viser siden for å bli intern
- `/vedtekter` viser vedtektene
- `/projects` viser prosjekter
- `/sanity` åpner den innebygde Sanity Studio-en

## Kom i gang

1. Installer avhengigheter:

```bash
npm install
```

2. Opprett en lokal env-fil:

```bash
cp .env.example .env
```

3. Fyll inn Sanity-verdiene i `.env`.

4. Start utviklingsserveren:

```bash
npm run dev
```

5. Åpne [http://localhost:3000](http://localhost:3000).

## Miljøvariabler

Dette er variablene appen forventer i dag:

| Variabel | Påkrevd | Formål |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Ja | Sanity-prosjekt-ID brukt av nettsiden og Studio |
| `NEXT_PUBLIC_SANITY_DATASET` | Ja | Sanity-datasett, vanligvis `production` |
| `SANITY_API_VERSION` | Ja | Sanity API-versjon, for øyeblikket `2025-01-01` |
| `SANITY_READ_TOKEN` | Valgfri | Lesetoken for private datasett eller beskyttet innhold |

## Innholdsmodell

Sanity-skjemaene ligger i `sanity/schemas/` og inkluderer per nå:

- `utgave`
- `project`
- `aboutPage`
- `internPage`
- `redaksjonenPage`
- `vedtekterPage`
- `homePage`
- `footer`
- `employee`

## Prosjektstruktur

```text
app/
  (site)/                Offentlige sider
  (studio)/sanity/       Innebygd Sanity Studio
components/              Delte UI-komponenter
lib/                     Sanity-klient, bildehjelpere og GROQ-spørringer
public/                  Statiske filer og støttefiler for PDF-viseren
sanity/                  Studio-konfigurasjon, skjemaer og tilpasset struktur
```

## Notater

- Repoet inkluderer bundla filer for PDF-viseren i `public/`.
- `.gitattributes` markerer disse leverandørfilene som `linguist-vendored`, slik at språkstatistikken på GitHub i større grad gjenspeiler TypeScript-koden i appen.
- Root layout bruker `revalidate = 10`, så publisert innhold oppdateres jevnlig uten full rebuild.

## Skript

```bash
npm run dev
npm run build
npm run start
npm run lint
```
