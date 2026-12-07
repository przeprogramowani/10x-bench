# Przeprogramowani.pl — strona projektu

Nowoczesna, responsywna strona projektu [Przeprogramowani.pl](https://przeprogramowani.pl)
zbudowana w **Astro + React + Tailwind CSS 4**, gotowa do wdrożenia na **Cloudflare**
(Workers ze static assets lub Pages).

## Strony

- `/` — hero z **10xDevs** (AI-Native Software Engineering), sekcja kursów
  (**Opanuj Frontend: AI Edition**, **Opanuj TypeScript: Frontend Pro**, 10xDevs),
  najnowsze odcinki podcastu, najnowsze filmy YouTube, newsletter 3-2-1 i marki „Zaufali nam”.
- `/o-nas` — misja, sylwetki założycieli (Przemek Smyrdek, Marcin Czarkowski), filary działalności, kontakt.
- `/kursy` — szczegółowe sekcje wszystkich trzech programów (agendy, fakty, CTA).
- `/podcast` — najnowsze odcinki **Opanuj.AI Podcast** i **Przeprogramowani ft. Gość**
  (interaktywne zakładki React), linki do Spotify / Apple Podcasts / RSS.
- `/youtube` — najnowsze filmy z kanału (siatka React z odtwarzaczem w modalu, `youtube-nocookie`).
- `/404` — strona błędu.

## Skąd pochodzą dane

Treści o działalności, kursach i prowadzących pochodzą z publicznych stron
przeprogramowani.pl, opanujfrontend.pl, opanujtypescript.pl i 10xdevs.pl.

Najnowsze odcinki i filmy są pobierane **podczas każdego builda** z publicznych feedów:

- YouTube (Atom): `https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw`
- Opanuj.AI Podcast (RSS): `https://anchor.fm/s/e2cb03d0/podcast/rss`
- Przeprogramowani ft. Gość (RSS): `https://anchor.fm/s/c72d808/podcast/rss`

Jeśli sieć jest niedostępna, build używa danych zapisanych w `src/data/fallback.json`
i nadal przechodzi. Snapshot odświeżysz ręcznie: `npm run content`.

## Uruchomienie lokalne

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build i podgląd produkcyjny

```bash
npm run build      # statyczny build do dist/ (z pobraniem najnowszych treści)
npm run preview    # podgląd builda
```

## Wdrożenie na Cloudflare

Projekt jest w 100% statyczny (`output: 'static'`), więc nie wymaga żadnych
bindingów ani runtime’u serwerowego — działa na Cloudflare „z pudełka”.

### Opcja A: Cloudflare Workers (static assets) — zalecana

Konfiguracja jest już w `wrangler.jsonc` (katalog `dist`, obsługa 404).

```bash
npx wrangler login
npm run deploy     # = astro build && wrangler deploy
```

### Opcja B: Cloudflare Pages

```bash
npm run deploy:pages   # = astro build && wrangler pages deploy dist
```

Albo przez dashboard: *Workers & Pages → Create → Pages → Connect to Git*,
ustawienia builda:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node:** 20+ (zalecane 22)

Każdy nowy build/deploy automatycznie odświeża listę odcinków i filmów.

## Stack i struktura

- **Astro 5** — statyczne strony, SEO (canonical, OG, sitemap), obrazy lokalne w `public/`.
- **React 19** — wyspy interaktywne: menu mobilne (`MobileMenu`), zakładki podcastów
  (`PodcastTabs`), siatka filmów z modalem (`VideoGrid`).
- **Tailwind CSS 4** — przez `@tailwindcss/vite`, motyw w `src/styles/global.css`
  (ciemny motyw, akcenty pomarańcz/fiolet, fonty Inter Variable + Space Grotesk Variable).
- **fast-xml-parser** — parsowanie feedów RSS/Atom w `src/lib/feeds.ts`.

```
src/
  components/   # komponenty Astro + wyspy React
  data/         # fallback.json (snapshot treści)
  layouts/      # Base.astro (head, SEO, header, footer)
  lib/          # feeds.ts (pobieranie/parsowanie), content.ts (cache+fallback), site.ts (dane)
  pages/        # index, o-nas, kursy, podcast, youtube, 404
  styles/       # global.css (Tailwind 4 + motyw)
scripts/        # generate-fallback.mjs (npm run content)
```

## Dostępność i wydajność

- Semantyczny HTML, skip-link, `aria` dla menu/zakładek/modala, zamykanie klawiszem Escape.
- `prefers-reduced-motion` wyłącza animacje (m.in. marquee marek).
- Lazy loading obrazów, `fetchpriority` dla hero, lokalne fonty (bez zewnętrznych CDN).
- Minimalny JS: React tylko tam, gdzie jest interakcja (~67 kB gzip łącznie z runtime).