'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Game, GameImage } from '@/config/games'
import { gamesPage } from '@/config/site'
import { youtubeEmbedUrl, youtubeWatchUrl } from '@/lib/youtube'

type Props = {
  name: string
  trailer: NonNullable<Game['trailer']>
  poster: GameImage
  sizes: string
}

// A game's screen with its trailer behind a play button. Until someone presses it,
// the screen is the game's own image and nothing loads from YouTube. Pressing it
// swaps in the youtube-nocookie.com player, which starts at once. Without
// JavaScript (or with a modifier key) it is a plain link to the video on YouTube.
export function TrailerScreen({ name, trailer, poster, sizes }: Props) {
  const [playing, setPlaying] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)

  // The button the viewer pressed is gone, so hand focus to the player.
  useEffect(() => {
    if (playing) frame.current?.focus()
  }, [playing])

  if (playing) {
    return (
      <iframe
        ref={frame}
        className="trailer-frame"
        src={youtubeEmbedUrl(trailer.youtubeId)}
        title={trailer.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    )
  }

  return (
    <a
      className="trailer-poster"
      href={youtubeWatchUrl(trailer.youtubeId)}
      aria-label={`${gamesPage.trailer.play}: ${name}, ${trailer.length}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        setPlaying(true)
      }}
    >
      <Image src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} sizes={sizes} />
      <span className="trailer-badge" aria-hidden="true">
        <span className="trailer-icon">▶</span>
        {gamesPage.trailer.play}
        <span className="trailer-length">{trailer.length}</span>
      </span>
    </a>
  )
}
