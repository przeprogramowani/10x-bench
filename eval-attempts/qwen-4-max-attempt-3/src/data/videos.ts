export type VideoKind = 'video' | 'short';

export interface Video {
  id: string;
  title: string;
  /** ISO date */
  published: string;
  url: string;
  thumbnail: string;
  views: number;
  kind: VideoKind;
}

export const YT_CHANNEL_ID = 'UCb2Y3vMeD6N4WDt5Acw7Arw';
export const YT_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;

/** Migawka ostatnich filmów z kanału YouTube (stan na 7 grudnia 2026). */
export const VIDEOS_SNAPSHOT: Video[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains - raport i wnioski po konferencji Air Day Poland 2026',
    published: '2026-12-05',
    url: 'https://www.youtube.com/watch?v=DmD_rZxDIIc',
    thumbnail: '/img/yt/DmD_rZxDIIc.jpg',
    views: 6146,
    kind: 'video',
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI - interfejs użytkownika',
    published: '2026-11-25',
    url: 'https://www.youtube.com/shorts/feDrLDT3J4M',
    thumbnail: '/img/yt/feDrLDT3J4M.jpg',
    views: 1815,
    kind: 'short',
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    published: '2026-11-23',
    url: 'https://www.youtube.com/shorts/ZCP_hpvwndE',
    thumbnail: '/img/yt/ZCP_hpvwndE.jpg',
    views: 1679,
    kind: 'short',
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    published: '2026-11-20',
    url: 'https://www.youtube.com/watch?v=_fEoLWNME_Q',
    thumbnail: '/img/yt/_fEoLWNME_Q.jpg',
    views: 3057,
    kind: 'video',
  },
  {
    id: 'PMdfO1_T0Co',
    title: 'Tego AI nie potrafi w 2026 (Infoshare Katowice 2026)',
    published: '2026-11-20',
    url: 'https://www.youtube.com/shorts/PMdfO1_T0Co',
    thumbnail: '/img/yt/PMdfO1_T0Co.jpg',
    views: 608,
    kind: 'short',
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr - opanuj stado agentów AI - Claude Code, Codex i Cursor w jednym workflow (Fragment 10xDevs)',
    published: '2026-11-04',
    url: 'https://www.youtube.com/watch?v=ANeMTAvDlxs',
    thumbnail: '/img/yt/ANeMTAvDlxs.jpg',
    views: 13293,
    kind: 'video',
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią twoją pracę',
    published: '2026-10-26',
    url: 'https://www.youtube.com/watch?v=TGVtRGHhruM',
    thumbnail: '/img/yt/TGVtRGHhruM.jpg',
    views: 18950,
    kind: 'video',
  },
  {
    id: 'Qc7lAZeNXt8',
    title: 'Jak testować AI i ufać wynikom benchmarków?',
    published: '2026-10-12',
    url: 'https://www.youtube.com/shorts/Qc7lAZeNXt8',
    thumbnail: '/img/yt/Qc7lAZeNXt8.jpg',
    views: 1720,
    kind: 'short',
  },
  {
    id: 'rRM4pXF_4yw',
    title: 'Programowanie kiedyś vs dziś #chatgpt #ai #webdev',
    published: '2026-09-29',
    url: 'https://www.youtube.com/shorts/rRM4pXF_4yw',
    thumbnail: '/img/yt/rRM4pXF_4yw.jpg',
    views: 5806,
    kind: 'short',
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI - wprowadź porządek do projektowego chaosu | 10xDevs',
    published: '2026-09-14',
    url: 'https://www.youtube.com/watch?v=wpWX4yI4DgA',
    thumbnail: '/img/yt/wpWX4yI4DgA.jpg',
    views: 4576,
    kind: 'video',
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    published: '2026-09-13',
    url: 'https://www.youtube.com/shorts/kvvQ-W66VHM',
    thumbnail: '/img/yt/kvvQ-W66VHM.jpg',
    views: 3798,
    kind: 'short',
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    published: '2026-09-12',
    url: 'https://www.youtube.com/shorts/8cHXeQN2tQw',
    thumbnail: '/img/yt/8cHXeQN2tQw.jpg',
    views: 2595,
    kind: 'short',
  },
  {
    id: '-wPzsA_fH54',
    title: 'AI napisało kod. Kto odważy się wdrożyć? Quality engineering, weryfikacja i code review z agentami',
    published: '2026-09-10',
    url: 'https://www.youtube.com/watch?v=-wPzsA_fH54',
    thumbnail: '/img/yt/-wPzsA_fH54.jpg',
    views: 7091,
    kind: 'video',
  },
  {
    id: 'uM0gFo_coEY',
    title: 'Od promptów do Skill Chains - utwórz własny 10xWorkflow | 10xDevs 4.0',
    published: '2026-09-09',
    url: 'https://www.youtube.com/watch?v=uM0gFo_coEY',
    thumbnail: '/img/yt/uM0gFo_coEY.jpg',
    views: 3598,
    kind: 'video',
  },
  {
    id: 'cKU4jlaUnZc',
    title: '10xDevs Demo Day LIVE 🎉 Zobacz 9 najlepszych projektów!',
    published: '2026-09-02',
    url: 'https://www.youtube.com/watch?v=cKU4jlaUnZc',
    thumbnail: '/img/yt/cKU4jlaUnZc.jpg',
    views: 6329,
    kind: 'video',
  },
];