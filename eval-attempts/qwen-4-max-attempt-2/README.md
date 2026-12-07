# Przeprogramowani.pl

Nowoczesna, responsywna strona projektu **Przeprogramowani** — „Szersze spojrzenie na programowanie”.
Zbudowana w oparciu o informacje o działalności projektu: kursy **10xDevs**, **Opanuj Frontend: AI Edition**
i **Opanuj TypeScript**, podcasty **Opanuj.AI** i **Przeprogramowani ft. Gość**, kanał YouTube oraz
ekosystem narzędzi (10xBench.ai, 10xCLI, 10xRules.ai, Opanuj.AI).

## Stack

- **[Astro 5](https://astro.build)** — statyczne strony (output: `static`), wyspy React tylko tam, gdzie potrzebna jest interakcja
- **[React 19](https://react.dev)** — menu mobilne, przełącznik podcastów, karty wideo z odtwarzaniem inline
- **[Tailwind CSS 4](https://tailwindcss.com)** — przez plugin `@tailwindcss/vite`, tokeny designu w `@theme`
- **[@astrojs/cloudflare](https://docs.astro.build/en/guides/integrations-guide/cloudflare/)** — adapter gotowy pod Cloudflare Pages
- Fonty self-hosted (`@fontsource-variable`): Inter, Space Grotesk, JetBrains Mono

## Strony

- `/` — hero z programem **10xDevs**, sekcja kursów (`#kursy`), ekosystem, najnowsze odcinki podcastu i filmy, newsletter (`#newsletter`)
- `/o-nas` — misja, założyciele (Przemek Smyrdek, Marcin Czarkowski), wartości, liczby, firmy, kontakt
- `/podcast` — oba podcasty z najnowszymi odcinkami (zakładki React) i linkami do platform
- `/youtube` — 12 najnowszych filmów z kanału (odtwarzanie inline po kliknięciu, lazy-loading)
- `404` — strona błędu w stylu terminala

Dane (odcinki, filmy, kursy, zespół) znajdują się w `src/data/*.ts` — aktualizacja treści nie wymaga
zmian w komponentach.

## Rozwój lokalny

```bash
npm install        # instalacja zależności
npm run dev        # serwer deweloperski (http://localhost:4321)
npm run build      # produkcyjny build do ./dist
npm run preview    # podgląd builda przez Cloudflare workerd (wrangler pages dev)
```

## Wdrożenie na Cloudflare

Projekt jest w pełni statyczny i skonfigurowany pod **Cloudflare Pages** (`wrangler.toml`,
`public/_headers`). Trzy drogi wdrożenia:

### 1. Wrangler CLI (najszybciej)

```bash
npx wrangler login
npm run deploy     # astro build + wrangler pages deploy dist
```

### 2. Cloudflare Pages — panel (Git integration)

1. Wypchnij repozytorium na GitHub/GitLab.
2. W panelu Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
3. Ustawienia builda:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Każdy push do gałęzi głównej automatycznie wdroży nową wersję.

### 3. Direct upload

```bash
npm run build
npx wrangler pages deploy dist --project-name przeprogramowani
```

Po wdrożeniu podepnij własną domenę w zakładce **Custom domains** projektu Pages.

## Struktura

```
src/
├── components/    # komponenty Astro + wyspy React (MobileMenu, PodcastShows, VideoCard…)
├── data/          # treści: kursy, podcasty, filmy, zespół, ekosystem, linki
├── layouts/       # BaseLayout (SEO, OG, scroll-reveal)
├── lib/           # formatowanie dat i liczb (pl-PL)
├── pages/         # index, o-nas, podcast, youtube, 404
└── styles/        # global.css — Tailwind 4 + tokeny designu
public/
├── img/           # zdjęcia zespołu, okładki podcastów, grafika hero
├── _headers       # nagłówki cache/bezpieczeństwa dla Cloudflare Pages
└── favicon.svg, robots.txt
```

---

© Przeprogramowani.pl — Szersze spojrzenie na programowanie