# Przeprogramowani.pl — strona projektu

Nowoczesna, responsywna strona projektu **Przeprogramowani** zbudowana w oparciu o dane
pobrane z sieci (przeprogramowani.pl, opanuj.ai, RSS YouTube i RSS podcastów).

## Stack

- **Astro 5** — statyczne strony (output `static`), zero JS tam, gdzie nie jest potrzebny
- **React 19** — interaktywne wyspy: menu mobilne, zakładki podcastów, filtr filmów
- **Tailwind CSS 4** — style przez `@tailwindcss/vite`, motyw ciemny z fioletowym akcentem
- **Cloudflare Pages** — gotowe do wdrożenia (konfiguracja `wrangler.jsonc`, nagłówki `public/_headers`)

## Podstrony

- `/` — hero z programem **10xDevs**, sekcja kursów **Opanuj Frontend: AI Edition**
  i **Opanuj TypeScript**, najnowsze odcinki podcastu, najnowsze filmy, newsletter 3-2-1
- `/kursy` — szczegóły wszystkich trzech programów + dla kogo są przeznaczone
- `/podcast` — najnowsze odcinki **Opanuj.AI Podcast** i **Przeprogramowani ft. Gość**
  (zakładki React), linki do Spotify / Apple Podcasts / RSS
- `/youtube` — najnowsze filmy z kanału (React: filtr Wszystkie / Filmy / Shorts),
  miniatury, daty i liczby wyświetleń
- `/o-nas` — misja, zespół (Przemek Smyrdek, Marcin Czarkowski), wartości, statystyki,
  firmy, które zaufały, kontakt

## Wymagania

- Node.js 20+ (zalecane 22+)

## Komendy

- `npm install` — instalacja zależności
- `npm run dev` — serwer deweloperski (`http://localhost:4321`)
- `npm run build` — produkcyjny build do `dist/`
- `npm run preview` — podgląd builda
- `npm run check` — kontrola typów (astro check)
- `npm run deploy` — build + wdrożenie na Cloudflare Pages (wrangler)

## Skąd biorą się dane

Przy każdym buildzie strona pobiera świeże dane:

- filmy z RSS kanału YouTube (`UCb2Y3vMeD6N4WDt5Acw7Arw`),
- odcinki Opanuj.AI z RSS (`https://anchor.fm/s/e2cb03d0/podcast/rss`).

Jeśli sieć jest niedostępna, build używa lokalnej migawki danych z `src/data/`
(stan na 7 grudnia 2026) — strona **zawsze** się zbuduje. Pozostałe treści (zespół,
kursy, odcinki ft. Gość) pochodzą z oficjalnych stron projektu.

## Wdrożenie na Cloudflare Pages

### Opcja A: integracja z Git (zalecana)

1. Wypchnij repozytorium na GitHub/GitLab.
2. W Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Ustawienia builda:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - Node.js: ustaw `NODE_VERSION=22` w zmiennych środowiskowych (opcjonalnie).
4. Każdy push automatycznie wdroży nową wersję; przy buildzie odświeżą się też
   najnowsze filmy i odcinki podcastu.

### Opcja B: wrangler CLI

```bash
npx wrangler login
npm run deploy
```

Projekt jest skonfigurowany w `wrangler.jsonc` (`pages_build_output_dir: ./dist`).

## Struktura

```
src/
  components/   # komponenty Astro + wyspy React (.tsx)
  data/         # dane: kursy, zespół, podcasty, filmy (migawki)
  layouts/      # Base.astro (head, SEO, OG, header/footer)
  lib/          # feeds.ts (RSS z fallbackiem), format.ts
  pages/        # index, kursy, podcast, youtube, o-nas
  styles/       # global.css (Tailwind 4 + motyw)
public/
  img/          # zdjęcia zespołu, banery kursów, okładki, miniatury YT
  _headers      # nagłówki cache/bezpieczeństwa dla Cloudflare Pages
  robots.txt, favicon.svg
```