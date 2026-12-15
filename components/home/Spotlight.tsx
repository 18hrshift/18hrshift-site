import { gamesPage, home } from '@/config/site'
import { playLabel, spotlightGame } from '@/lib/content'
import { youtubeWatchUrl } from '@/lib/youtube'
import { GameScreen } from '@/components/games/GameScreen'
import { ExternalLink, OwnerTags, Status } from '@/components/ui/primitives'

const screenSizes = '(max-width: 1000px) 92vw, 60vw'

// The wide lead card above the featured grid: one game, its trailer (or capture),
// the line written for it in config and links to play it and to watch the trailer.
export function Spotlight() {
  const { spotlight } = home.featured
  const game = spotlightGame()
  return (
    <article className={`spotlight cartridge--${game.accent}`} aria-labelledby="spotlight-title">
      <GameScreen game={game} className="spotlight-screen" sizes={screenSizes} />
      <div className="spotlight-info">
        <div className="featured-tags">
          <span className="eyebrow spotlight-flag">{spotlight.flag}</span>
          <OwnerTags owners={game.owners} />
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
