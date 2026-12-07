export const FEEDS = {
  youtube:
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw',
  podcastPrzeprogramowani: 'https://anchor.fm/s/c72d808/podcast/rss',
  podcastOpanujAi: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
} as const;

export const SHOWS = {
  opanujai: {
    slug: 'opanujai',
    name: 'Opanuj.AI Podcast',
    tagline: 'Comiesięczne podsumowanie najważniejszych wydarzeń ze świata AI',
    listeners: 'Ponad 4000 słuchaczy',
    spotify: 'https://open.spotify.com/show/3D6LmchBdoqL2sWkQjvWOy',
    apple: 'https://podcasts.apple.com/pl/podcast/opanuj-ai-podcast/id1690353799',
    rss: FEEDS.podcastOpanujAi,
  },
  przeprogramowani: {
    slug: 'przeprogramowani',
    name: 'Przeprogramowani ft. Gość',
    tagline: 'Rozmowy dla głodnych wiedzy — technologia, kariera i rozwój',
    listeners: 'Ponad 3800 słuchaczy',
    spotify: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    apple: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    rss: FEEDS.podcastPrzeprogramowani,
  },
} as const;

export type ShowSlug = keyof typeof SHOWS;