// YouTube addresses for a trailer id from config/games.ts. The embed uses the
// privacy-enhanced youtube-nocookie.com host, and the card only loads it once a
// viewer asks (components/games/TrailerScreen.tsx). A malformed id fails the build.

const videoId = /^[\w-]{11}$/

function checked(id: string): string {
  if (!videoId.test(id)) throw new Error(`Bad YouTube video id "${id}" in config.`)
  return id
}

export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${checked(id)}`

// rel=0 keeps the end screen's suggestions to this channel.
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${checked(id)}?autoplay=1&rel=0`
