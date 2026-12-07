export interface Video {
  id: string;
  title: string;
  published: string;
  views: number;
}

/** Najnowsze filmy z kanału YouTube Przeprogramowani (stan: grudzień 2026). */
export const VIDEOS: Video[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains — raport i wnioski po konferencji Air Day Poland 2026',
    published: '2026-12-05',
    views: 6160,
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI — interfejs użytkownika',
    published: '2026-11-25',
    views: 1815,
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    published: '2026-11-23',
    views: 1679,
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie — jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    published: '2026-11-20',
    views: 3057,
  },
  {
    id: 'PMdfO1_T0Co',
    title: 'Tego AI nie potrafi w 2026 (Infoshare Katowice 2026)',
    published: '2026-11-20',
    views: 608,
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr — opanuj stado agentów AI: Claude Code, Codex i Cursor w jednym workflow (Fragment 10xDevs)',
    published: '2026-11-04',
    views: 13293,
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią twoją pracę',
    published: '2026-10-26',
    views: 18950,
  },
  {
    id: 'Qc7lAZeNXt8',
    title: 'Jak testować AI i ufać wynikom benchmarków?',
    published: '2026-10-12',
    views: 1720,
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI — wprowadź porządek do projektowego chaosu | 10xDevs',
    published: '2026-09-14',
    views: 4576,
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    published: '2026-09-13',
    views: 3798,
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    published: '2026-09-12',
    views: 2595,
  },
  {
    id: '-wPzsA_fH54',
    title: 'AI napisało kod. Kto odważy się wdrożyć? Quality engineering, weryfikacja i code review z agentami',
    published: '2026-09-10',
    views: 7091,
  },
];

export const YT_CHANNEL = {
  name: 'Przeprogramowani',
  url: 'https://www.youtube.com/c/przeprogramowani',
  subscribeUrl: 'https://www.youtube.com/c/przeprogramowani?sub_confirmation=1',
  description:
    'Rozwój nowoczesnego programisty: AI w praktyce, inżynieria oprogramowania, fragmenty kursów 10xDevs i rozmowy z ekspertami branży.',
};