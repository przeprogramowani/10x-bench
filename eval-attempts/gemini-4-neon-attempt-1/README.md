# Przeprogramowani.pl

Nowoczesna, responsywna strona projektu **Przeprogramowani.pl** zbudowana w oparciu o **Astro**, **React**, **Tailwind CSS** oraz adapter **Cloudflare** (`@astrojs/cloudflare` + `wrangler.jsonc`).

## Struktura podstron

- `/` — Strona główna z sekcją Hero poświęconą **10xDevs**, sekcją kursów (**Opanuj Frontend: AI Edition**, **Opanuj TypeScript**, **Opanuj AI**), podglądem najnowszych filmów YouTube i odcinków podcastów oraz newsletterem 3-2-1.
- `/o-nas` — Misja projektu, sylwetki twórców (Przemek Smyrdek, Marcin Czarkowski), historia od 2017 roku oraz informacje o współpracy.
- `/podcast` — Obie serie (**Opanuj.AI Podcast** i **Przeprogramowani ft. Gość**) z najnowszymi odcinkami, wyszukiwarką i filtrowaniem w React.
- `/youtube` — Ostatnie filmy z kanału `@Przeprogramowani` z filtrowaniem po kategoriach, wyszukiwarką oraz wbudowanym odtwarzaczem modalnym.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Budowanie i wdrożenie na Cloudflare

Projekt jest gotowy do wdrożenia na **Cloudflare Workers (Static Assets)** oraz **Cloudflare Pages**:

```bash
# Zbudowanie wersji produkcyjnej
npm run build

# Wdrożenie na Cloudflare za pomocą Wranglera
npm run deploy
```

Konfiguracja wdrożenia znajduje się w pliku [`wrangler.jsonc`](./wrangler.jsonc) oraz [`astro.config.mjs`](./astro.config.mjs), a nagłówki bezpieczeństwa i cache'owania w [`public/_headers`](./public/_headers).
