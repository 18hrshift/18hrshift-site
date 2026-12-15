import Image from 'next/image'
import Link from 'next/link'
import type { Game } from '@/config/games'
import { gamesPage } from '@/config/site'
import { playLabel } from '@/lib/content'
import { ExternalLink, OwnerTags, Status } from '@/components/ui/primitives'
import { GameScreen, TitleScreen } from './GameScreen'

const host = (url: string) => new URL(url).host
const screenSizes = '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw'

// A game as a cartridge: genre and owners on the label, its labeled image on the
// screen (a play button for its trailer, when it has one), then the honest
// line, status, how it plays (when there's more to say) and a link to play, or
// what's coming instead when there's no build yet.
export function GameCard({ game, headingLevel = 2 }: { game: Game; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article id={game.id} className={`cartridge cartridge--${game.accent}`} aria-labelledby={`${game.id}-title`}>
      <div className="cartridge-label">
        <span className="eyebrow cartridge-genre">{game.genre}</span>
        <OwnerTags owners={game.owners} />
      </div>
      <GameScreen game={game} className="cartridge-screen" sizes={screenSizes} />
      <div className="cartridge-body">
        <Heading id={`${game.id}-title`} className="cartridge-name">
          {game.name}
          {game.nameNote && <span className="name-note">{game.nameNote}</span>}
        </Heading>
        <p className="cartridge-line">{game.line}</p>
        <div className="cartridge-meta">
          <Status>{game.status}</Status>
          {game.bestOn && <span className="eyebrow cartridge-best">{game.bestOn}</span>}
        </div>
        {game.note && <p className="cartridge-note">{game.note}</p>}
        {game.about && (
          <details className="cartridge-about">
            <summary>{gamesPage.aboutLabel}</summary>
            <ul>{game.about.map((point) => <li key={point}>{point}</li>)}</ul>
          </details>
        )}
        {game.url ? (
          <ExternalLink className="cartridge-play" href={game.url}>
            <span>{playLabel(game)}<span className="sr-only"> {game.name}</span></span>
            <span className="cartridge-host">{host(game.url)} <span aria-hidden="true">↗</span></span>
          </ExternalLink>
        ) : (
          <p className="cartridge-play cartridge-play--soon">{game.comingSoon}</p>
        )}
      </div>
    </article>
  )
}

// The small version for the home page strip: links to the game's card on /games.
export function MiniCartridge({ game }: { game: Game }) {
  return (
    <li className={`mini-cart cartridge--${game.accent}`}>
      <Link className="mini-cart-link" href={`${gamesPage.path}#${game.id}`}>
        <span className="mini-cart-screen">
          {game.image
            ? <Image src={game.image.src} alt="" width={game.image.width} height={game.image.height} sizes="260px" />
            : <TitleScreen name={game.name} small />}
        </span>
        <span className="mini-cart-name">{game.name}</span>
        <span className="mini-cart-status">{game.status}</span>
      </Link>
    </li>
  )
}
