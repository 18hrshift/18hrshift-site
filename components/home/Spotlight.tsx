import Image from 'next/image'
import { gamesPage, home } from '@/config/site'
import { playLabel, spotlightGame } from '@/lib/content'
import { youtubeWatchUrl } from '@/lib/youtube'
import { TrailerScreen } from '@/components/games/TrailerScreen'
import { ExternalLink, OwnerTag, Status } from '@/components/ui/primitives'

const screenSizes = '(max-width: 1000px) 92vw, 60vw'

// The wide lead card above the featured grid: one game, its trailer (or capture),
// the line written for it in config and links to play it and to watch the trailer.
export function Spotlight() {
  const { spotlight } = home.featured
  const game = spotlightGame()
  return (
    <article className={`spotlight cartridge--${game.accent}`} aria-labelledby="spotlight-title">
      <figure className="spotlight-screen">
        {game.trailer
          ? <TrailerScreen name={game.name} trailer={game.trailer} poster={game.capture} sizes={screenSizes} />
          : <Image src={game.capture.src} alt={game.capture.alt} width={game.capture.width} height={game.capture.height} sizes={screenSizes} />}
        <figcaption className="eyebrow cartridge-caption">{gamesPage.captureLabel}</figcaption>
      </figure>
      <div className="spotlight-info">
        <div className="featured-tags">
          <span className="eyebrow spotlight-flag">{spotlight.flag}</span>
          <OwnerTag owner={game.owner} />
        </div>
        <p className="eyebrow featured-kind">{game.genre}</p>
        <h3 id="spotlight-title" className="spotlight-name">{game.name}</h3>
        <p className="spotlight-line">{spotlight.line}</p>
        <div className="cartridge-meta">
          <Status>{game.status}</Status>
          {game.bestOn && <span className="eyebrow cartridge-best">{game.bestOn}</span>}
        </div>
        <div className="spotlight-actions">
          {game.url && (
            <ExternalLink className="button button-accent spotlight-play" href={game.url}>
              {playLabel(game)} <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
          {game.trailer && (
            <ExternalLink className="button button-outline" href={youtubeWatchUrl(game.trailer.youtubeId)}>
              {gamesPage.trailer.youtube} <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}
