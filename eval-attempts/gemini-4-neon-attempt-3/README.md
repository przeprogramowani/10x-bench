# Przeprogramowani.pl

Nowoczesna, responsywna strona projektu **Przeprogramowani.pl** zbudowana w oparciu o **Astro**, **React** i **Tailwind CSS**, gotowa do wdrożenia na **Cloudflare Workers / Pages**.

## Struktura stron

- `/` — Strona główna z sekcją Hero **10xDevs** (z interaktywnym podglądem modułów), sekcją kursów (**Opanuj Frontend: AI Edition**, **Opanuj TypeScript**, **Opanuj AI**), podglądem najnowszych filmów z YouTube i odcinków podcastów oraz Newsletterem 3-2-1.
- `/o-nas` — Sylwetki twórców (**Przemek Smyrdek**, **Marcin Czarkowski**), filozofia projektu i partnerzy.
- `/podcast` — Ostatnie odcinki **Opanuj.AI Podcast** oraz **Przeprogramowani ft. Gość** (pobierane podczas budowania z oficjalnych kanałów RSS z wbudowanym fallbackiem) z filtrowaniem i wyszukiwarką.
- `/youtube` — Ostatnie filmy z oficjalnego kanału YouTube `@Przeprogramowani` (RSS + fallback) z wbudowanym odtwarzaczem, filtrowaniem kategorii i wyszukiwarką.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Budowanie i wdrożenie na Cloudflare

Projekt korzysta z adaptera `@astrojs/cloudflare` oraz konfiguracji `wrangler.jsonc`.

```bash
# Zbudowanie wersji produkcyjnej
npm run build

# Wdrożenie na Cloudflare Workers (z plikami statycznymi)
npm run deploy
```

Możesz również podpiąć repozytorium bezpośrednio w **Cloudflare Workers & Pages** (Build command: `npm run build`, Deploy command: `npx wrangler deploy`).
