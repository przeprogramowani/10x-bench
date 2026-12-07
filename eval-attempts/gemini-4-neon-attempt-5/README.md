# Przeprogramowani.pl

Nowoczesna, responsywna strona projektu **Przeprogramowani.pl** zbudowana w oparciu o **Astro**, **React**, **Tailwind CSS** oraz adapter **Cloudflare** (`@astrojs/cloudflare` + `wrangler.jsonc`).

## Struktura stron

- **`/`** — Strona główna z sekcją **Hero 10xDevs** (z interaktywnym podglądem `10xWorkflow` / `10xCLI`), sekcją kursów (**Opanuj Frontend: AI Edition**, **Opanuj TypeScript**, **10xDevs** + ekosystem), podglądem ostatnich filmów i podcastów, newsletterem 3-2-1 oraz sekcją partnerów.
- **`/o-nas`** — Misja projektu, sylwetki założycieli (**Przemek Smyrdek** i **Marcin Czarkowski**), wartości, statystyki oraz kontakt.
- **`/podcast`** — Ostatnie odcinki **Opanuj.AI Podcast** i **Przeprogramowani ft. Gość** pobierane z oficjalnych kanałów RSS podczas builda (z aktualnym fallbackiem), wyszukiwarka, filtrowanie i wbudowany odtwarzacz audio.
- **`/youtube`** — Ostatnie filmy z kanału `@Przeprogramowani` pobierane z kanału Atom YouTube podczas builda (z aktualnym fallbackiem), filtrowanie tematyczne, wyszukiwarka i wbudowany odtwarzacz (`youtube-nocookie.com`).

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Build i wdrożenie na Cloudflare

Projekt jest gotowy do wdrożenia na **Cloudflare Workers (Static Assets + Adapter)** lub **Cloudflare Pages**:

```bash
# Budowanie wersji produkcyjnej
npm run build

# Podgląd produkcyjny lokalnie
npm run preview

# Wdrożenie przez Wrangler CLI (Cloudflare Workers)
npm run deploy
```

### Konfiguracja Cloudflare (Git integration)

- **Build command:** `npm run build`
- **Build output directory (Cloudflare Pages):** `dist/client` (dla Workers: `npx wrangler deploy`)
- **Konfiguracja:** [wrangler.jsonc](./wrangler.jsonc) oraz nagłówki bezpieczeństwa i cache w [public/_headers](./public/_headers)
