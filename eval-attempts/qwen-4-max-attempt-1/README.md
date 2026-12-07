# Przeprogramowani.pl — strona projektu

Nowoczesna, responsywna strona projektu [Przeprogramowani.pl](https://przeprogramowani.pl)
zbudowana w stacku **Astro + React + Tailwind CSS 4**, gotowa do wdrożenia na **Cloudflare**.

## Strony

- `/` — hero z programem **10xDevs** (AI-Native Software Engineering), sekcja kursów
  (**10xDevs**, **Opanuj Frontend: AI Edition**, **Opanuj TypeScript**), najnowsze
  odcinki podcastów, najnowsze filmy YouTube, newsletter 3-2-1 i sekcja „Zaufali nam”.
- `/o-nas` — misja, sylwetki założycieli (Przemek Smyrdek, Marcin Czarkowski),
  wartości, liczby i kontakt.
- `/podcast` — oba podcasty (**Opanuj.AI**, **Przeprogramowani ft. Gość**) z ostatnimi
  odcinkami, filtrowanie po show (zakładki React) i linki do platform.
- `/youtube` — ostatnie filmy z kanału z odtwarzaniem w lightboxie (React) bez
  opuszczania strony.
- `404` — strona błędu.

## Skąd pochodzą dane

Treści merytoryczne zebrano z publicznych źródeł: przeprogramowani.pl, 10xdevs.pl,
opanujfrontend.pl, opanujtypescript.pl oraz feedów RSS.

Ostatnie odcinki i filmy są pobierane **przy buildzie** (SSG) z oficjalnych feedów:

- YouTube: `https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw`
- Opanuj.AI: `https://anchor.fm/s/e2cb03d0/podcast/rss`
- Przeprogramowani ft. Gość: `https://anchor.fm/s/c72d808/podcast/rss`

Jeśli feed jest niedostępny, build używa snapshotów z `src/data/*.json`, więc
nigdy się nie wysypie. Snapshoty odświeżysz poleceniem `npm run snapshots`.
Aby strona na produkcji miała zawsze świeże treści, ustaw cykliczny rebuild
(np. cron w CI albo Cloudflare Pages build hook / Workers Builds).

## Stack

- [Astro 5](https://astro.build) — statyczny output (SSG), wyspy React
- [React 19](https://react.dev) — interaktywne komponenty (menu mobilne, zakładki
  podcastów, lightbox wideo)
- [Tailwind CSS 4](https://tailwindcss.com) — przez plugin `@tailwindcss/vite`
- TypeScript (strict)

## Uruchomienie lokalne

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build i podgląd produkcyjny

```bash
npm run build      # wynik w ./dist
npm run preview    # podgląd builda (Astro)
npm run cf:preview # podgląd przez Wrangler (środowisko Cloudflare)
```

## Wdrożenie na Cloudflare

Projekt jest skonfigurowany jako **Cloudflare Worker z static assets**
(`wrangler.jsonc` wskazuje katalog `dist/`, obsługa 404 przez `404-page`).

### Opcja 1: Wrangler CLI

```bash
npx wrangler login
npm run deploy     # astro build && wrangler deploy
```

### Opcja 2: Cloudflare Pages / Workers Builds (git)

Podłącz repozytorium w panelu Cloudflare i ustaw:

- Build command: `npm run build`
- Build output directory: `dist`

Każdy push do gałęzi produkcyjnej zbuduje i wdroży stronę; dane z feedów
odświeżą się przy każdym buildzie.

## Struktura

```
src/
  components/    # komponenty Astro + wyspy React (.tsx)
  data/          # snapshoty feedów (fallback offline)
  layouts/       # Base.astro (head, meta, OG, fonty)
  lib/           # parser RSS/Atom, pobieranie danych, formatowanie
  pages/         # index, o-nas, podcast, youtube, 404
  styles/        # global.css (Tailwind 4 + motyw)
scripts/
  update-snapshots.mjs  # odświeżanie snapshotów feedów
```