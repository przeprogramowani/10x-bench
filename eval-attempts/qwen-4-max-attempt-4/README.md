# Przeprogramowani.pl — strona projektu

Nowoczesna, responsywna strona projektu **Przeprogramowani** zbudowana w stacku
**Astro + React + Tailwind CSS**, gotowa do wdrożenia na **Cloudflare Pages**.

Treści (podcasty, filmy YouTube, informacje o kursach i twórcach) zostały pobrane
z publicznych źródeł: przeprogramowani.pl, 10xdevs.pl, opanujfrontend.pl,
opanujtypescript.pl oraz feedów RSS podcastów i kanału YouTube.

## Podstrony

- `/` — hero z programem **10xDevs**, sekcja kursów (10xDevs, Opanuj Frontend,
  Opanuj TypeScript), najnowsze odcinki podcastów, najnowsze filmy YouTube,
  skrócone „O nas” i CTA newslettera
- `/o-nas` — misja, sylwetki Przemka Smyrdka i Marcina Czarkowskiego, statystyki,
  wartości, obszary działalności i firmy, które zaufały Przeprogramowanym
- `/podcast` — przełącznik React między show **Opanuj.AI** i **Przeprogramowani
  ft. Gość**, 8 najnowszych odcinków każdego z nich z odsłuchem inline (RSS)
- `/youtube` — 12 najnowszych filmów z kanału; kliknięcie otwiera modal
  z odtwarzaczem YouTube (youtube-nocookie) bez opuszczania strony
- `404` — strona błędu

## Stack

- [Astro 5](https://astro.build) — statyczny output (zero JS poza wyspami)
- [React 19](https://react.dev) — interaktywne wyspy: nagłówek z menu mobilnym,
  zakładki podcastów z odtwarzaczem audio, siatka filmów z modalem wideo
- [Tailwind CSS 4](https://tailwindcss.com) — przez `@tailwindcss/vite`
- Fonty: Inter Variable + Space Grotesk Variable (self-hosted, `@fontsource`)

## Komendy

- `npm install` — instalacja zależności
- `npm run dev` — serwer deweloperski (`localhost:4321`)
- `npm run build` — produkcyjny build do `dist/`
- `npm run preview` — podgląd builda
- `npm run refresh` — ponowne pobranie najnowszych odcinków/filmów do `src/data/*.json`
- `npm run deploy` — build + wdrożenie na Cloudflare Pages (`wrangler`)

## Aktualizacja treści

Najnowsze odcinki i filmy są pobierane z publicznych feedów RSS skryptem
`scripts/fetch-content.mjs` i zapisywane w `src/data/`:

- YouTube: `https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw`
- Przeprogramowani ft. Gość: `https://anchor.fm/s/c72d808/podcast/rss`
- Opanuj.AI: `https://anchor.fm/s/e2cb03d0/podcast/rss`

Build jest w pełni offline — korzysta z zapisanych danych. Żeby odświeżyć
treści przed wdrożeniem, uruchom `npm run refresh`, a następnie `npm run build`.

## Wdrożenie na Cloudflare Pages

Projekt to statyczny Astro build — nie wymaga adaptera ani funkcji serverless.

### Opcja 1: Wrangler CLI

```bash
npm run deploy
# = astro build && wrangler pages deploy dist
```

Konfiguracja projektu znajduje się w `wrangler.toml`
(`pages_build_output_dir = "./dist"`). Przy pierwszym wdrożeniu Wrangler
poprosi o logowanie do Cloudflare i utworzenie projektu.

### Opcja 2: Git integration (Cloudflare dashboard)

1. Wypchnij repozytorium na GitHub/GitLab.
2. W Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Ustawienia builda:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - (opcjonalnie) **Build command:** `npm run refresh && npm run build`,
     żeby treści odświeżały się przy każdym deployu
4. Deploy. Nagłówki cache i bezpieczeństwa są w `public/_headers`.

## Struktura

```
├── astro.config.mjs          # Astro + React + Tailwind (static output)
├── wrangler.toml             # konfiguracja Cloudflare Pages
├── scripts/
│   ├── fetch-content.mjs     # pobieranie treści z RSS/YouTube
│   ├── generate-og.mjs       # generator obrazu OG (sharp)
│   └── process-portraits.mjs # portrety twórców dopasowane do ciemnego motywu
├── public/                   # favicon, og.png, zdjęcia twórców, _headers
└── src/
    ├── components/           # Astro + wyspy React (Header, PodcastTabs, VideoGrid)
    ├── data/                 # site.ts + pobrane JSON-y (videos, podcasts)
    ├── layouts/Base.astro    # SEO, nagłówek, stopka
    ├── pages/                # index, o-nas, podcast, youtube, 404
    └── styles/global.css     # Tailwind 4 + motyw (dark, brand orange/violet)
```