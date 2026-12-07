# Przeprogramowani.pl

Nowoczesna, responsywna strona projektu **Przeprogramowani.pl** zbudowana w oparciu o **Astro**, **React**, **Tailwind CSS v4** oraz adapter **Cloudflare** (`@astrojs/cloudflare` + `wrangler.jsonc`).

## Zakres strony

- **Strona główna (`/`)** — Hero z programem **10xDevs** i interaktywnym podglądem *10x Workflow*, sekcja kursów (**10xDevs**, **Opanuj Frontend: AI Edition**, **Opanuj TypeScript**), podgląd najnowszych odcinków podcastu i filmów YouTube, ekosystem narzędzi (*10xBench.ai*, *10xCLI*, *10xRules.ai*), Newsletter 3-2-1 oraz lista firm, które zaufały Przeprogramowanym.
- **O nas (`/o-nas`)** — Manifest projektu, sylwetki twórców (**Przemek Smyrdek**, **Marcin Czarkowski**), filary edukacyjne, oś czasu projektu oraz kontakt biznesowy.
- **Podcast (`/podcast`)** — Automatycznie pobierane (z RSS) najnowsze odcinki **Opanuj.AI Podcast** i **Przeprogramowani Podcast**, filtrowanie, wyszukiwarka oraz wbudowany odtwarzacz audio HTML5.
- **YouTube (`/youtube`)** — Automatycznie pobierane (z kanału `@Przeprogramowani`) ostatnie materiały wideo, filtrowanie tematyczne, wyszukiwarka oraz wbudowany odtwarzacz wideo (`youtube-nocookie.com`).

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Budowanie i wdrożenie na Cloudflare

Projekt jest skonfigurowany z adapterem `@astrojs/cloudflare` oraz plikiem `wrangler.jsonc`.

```bash
# Budowanie wersji produkcyjnej
npm run build

# Lokalny podgląd runtime Cloudflare Workers
npm run preview

# Wdrożenie na Cloudflare Workers (Static Assets)
npm run deploy
```
