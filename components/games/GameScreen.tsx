import Image from 'next/image'
import { imageLabels, type Game } from '@/config/games'
import { gamesPage } from '@/config/site'
import { TrailerScreen } from './TrailerScreen'

// A game's screen on its cartridge or in the spotlight: its image (behind a trailer
// button when it has a trailer), labeled with what kind of image it is. A game with
// no approved image yet shows its name as a title screen instead, labeled as such.
export function GameScreen({ game, className, sizes }: { game: Game; className: string; sizes: string }) {
  const { image } = game
  if (!image) {
    return (
      <figure className={className}>
        <TitleScreen name={game.name} />
        <figcaption className="eyebrow cartridge-caption">{gamesPage.noImageLabel}</figcaption>
      </figure>
    )
  }
  return (
    <figure className={className}>
      {game.trailer
        ? <TrailerScreen name={game.name} trailer={game.trailer} poster={image} sizes={sizes} />
        : <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} />}
      <figcaption className="eyebrow cartridge-caption">{imageLabels[image.kind]}</figcaption>
    </figure>
  )
}

// A game's name as a title screen, in place of an image it doesn't have yet.
export function TitleScreen({ name, small }: { name: string; small?: boolean }) {
  return <span className={small ? 'title-screen title-screen--small' : 'title-screen'} aria-hidden="true"><span className="title-screen-name">{name}</span></span>
}
