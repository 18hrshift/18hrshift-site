// Every game in the cabinet. Copy and status come from each game's own README and
// status docs; keep them in step when a game changes. Captures are real gameplay,
// taken from the live sites by scripts/capture-sites.mjs. A game whose link isn't
// its own playable site (no public build yet, or a store page like itch.io) uses a
// frame from its own capture tooling, cropped to 1440x900, marked `fromTooling` so
// the capture script leaves it alone.

import type { PersonId } from './people'

type GameBase = {
  id: string
  name: string
  // Shown next to the name when the name itself is provisional.
  nameNote?: string
  genre: string
  line: string
  status: string
  owner: PersonId
  accent: 'accent' | 'blue' | 'orange' | 'magenta'
  bestOn?: string
  note?: string
  // How it plays, a few short lines folded into the card under gamesPage.aboutLabel.
  about?: readonly string[]
  capture: { src: string; alt: string; width: number; height: number; fromTooling?: true }
  // A trailer on YouTube. The card's screen plays it in place, from youtube-nocookie.com,
  // and loads nothing from YouTube until someone asks for it (lib/youtube.ts).
  trailer?: { youtubeId: string; title: string; length: string }
}

// A game is playable now, with a link to play it, or not yet, with what is
// coming in place of that link. `playLabel` replaces gamesPage.play on the link
// when plain "Play" would undersell it, like a free demo.
export type Game = GameBase & (
  | { url: string; playLabel?: string; comingSoon?: never }
  | { url?: never; playLabel?: never; comingSoon: string }
)

const capture = (id: string, alt: string) => ({ src: `/games/${id}.webp`, alt: `Gameplay capture: ${alt}`, width: 1440, height: 900 })

export const games: readonly Game[] = [
  {
    id: 'biscayne',
    name: 'Sunken Assets',
    genre: 'Crime sim + roguelite',
    line: 'Miami Beach, 1983. Grandpa left you a strip mall and a mob debt. Run the shops, wash the mob’s money every week, and shoot your way through the Everglades.',
    status: 'In development',
    owner: 'john',
    url: 'https://18hrshift.itch.io/sunken-assets',
    playLabel: 'Play the free demo',
    accent: 'blue',
    bestOn: 'Desktop, keyboard or gamepad',
    about: [
      'Days on the strip: book repairs, buy leases, sign tenants and keep them happy. Grandpa Sal’s ledger keeps the books.',
      'Wednesdays, Nando drops off an envelope of dirty cash from the people at La Paloma. Sundays, he wants it back clean, plus the vig.',
      'Wash it through the laundromat, the pawn shop and any front that will have you. Wash more than a place could take in, and a detective comes around asking.',
      'Haggle with walk-ins at the pawn counter, and bid on abandoned lockers at the Saturday storage auction.',
      'Runs into the Everglades on Uncle Dale’s airboat: guns that fire on their own, level-ups, evolving weapons and a boss at the end of every stage.',
      'A strip full of neighbors: a disco owner who won’t admit disco is dead, a barber who remembers every word Sal said in his chair, and a laundry lady who is the best criminal on the block.',
    ],
    capture: { ...capture('biscayne', 'Collins Avenue by day, the pawn shop and the Suds City laundromat with tenants out front.'), fromTooling: true },
    trailer: { youtubeId: 'yh3nksGT9ZE', title: 'Sunken Assets trailer', length: '1:27' },
  },
  {
    id: 'exponential-dead',
    name: 'Exponential Dead',
    genre: 'The math runner',
    line: 'A cute-macabre roguelite. Steer a skeleton horde through math gates, multiply it, then march it into oversized boss fights.',
    status: 'In development',
    owner: 'john',
    url: 'https://ed.18hrshift.com',
    accent: 'magenta',
    bestOn: 'Desktop, mouse and keyboard',
    capture: capture('exponential-dead', 'a tiny necromancer and a skeleton horde on a grave road, heading for two math gates.'),
  },
  {
    id: 'ruff-n-tumble',
    name: 'Ruff-n-Tumble',
    genre: 'Herding',
    line: 'A tactical herding journey. Lead three dogs, guide the herd across risky country and bring them home.',
    status: 'In development',
    owner: 'john',
    url: 'https://ruffntumble.18hrshift.com',
    accent: 'orange',
    bestOn: 'Desktop, mouse and keyboard',
    capture: capture('ruff-n-tumble', 'three dogs waiting for orders on the home farm.'),
  },
  {
    id: 'specter',
    name: 'Specter 1-1',
    genre: 'Gunship',
    line: 'A tactical gunship experiment set in an alternate Cold War. Orbit above the city, protect the squad on the ground, and carry your losses.',
    status: 'Playable prototype',
    owner: 'john',
    url: 'https://c130.18hrshift.com',
    accent: 'blue',
    bestOn: 'Desktop, mouse and keyboard',
    capture: capture('specter', 'the gunship’s targeting view over a city, with weapon and squad readouts.'),
  },
  {
    id: 'fourth-and-chalk',
    name: '4th & Chalk',
    nameNote: 'Working title',
    genre: 'Football deckbuilder',
    line: 'A roguelike deckbuilder about American football. Build a deck of play-call cards and coach your way through a high school season.',
    status: 'Early build',
    owner: 'john',
    url: 'https://chalk.18hrshift.com',
    accent: 'accent',
    capture: capture('fourth-and-chalk', 'a hand of play-call cards under the scoreboard on a chalkboard field.'),
  },
  {
    id: 'flagged',
    name: 'Flagged',
    genre: 'NFL rules game',
    line: 'What’s the call? Learn the NFL rulebook one real play at a time, with the league’s own ruling behind every answer.',
    status: 'Live',
    owner: 'john',
    url: 'https://flagged.18hrshift.com',
    accent: 'accent',
    note: 'Independent fan project. Not affiliated with or endorsed by the NFL.',
    capture: capture('flagged', 'the daily call, a real play drawn in chalk with the question underneath.'),
  },
  {
    id: 'gasguesser',
    name: 'GasGuesser',
    genre: 'Daily guessing game',
    line: 'Real American gas stations with the price signs hidden. Guess the posted price of regular or diesel.',
    status: 'Beta',
    owner: 'john',
    url: 'https://gasguesser.18hrshift.com',
    accent: 'orange',
    capture: capture('gasguesser', 'a real gas station photo with the price hidden and the guess slider below.'),
  },
  {
    id: 'spotslop',
    name: 'SpotSlop',
    genre: 'Real or AI?',
    line: 'Five photos a day: real or AI? After each guess, see the real photo next to its AI twin, then challenge a friend to the same five.',
    status: 'Live',
    owner: 'joe',
    url: 'https://spotslop.art',
    accent: 'blue',
    bestOn: 'Phone or desktop',
    capture: capture('spotslop', 'photo 1 of the daily five, a table with wooden spoons, above the Real photo and AI-generated buttons.'),
  },
  {
    id: 'sorter',
    name: 'Sorter',
    genre: 'Ranking game',
    line: 'Rank things by picking between two at a time. Fruit Sorter is the first game.',
    status: 'Live',
    owner: 'john',
    url: 'https://sort.18hrshift.com',
    accent: 'orange',
    capture: capture('sorter', 'two fruits head to head in a which-would-you-rather-eat matchup.'),
  },
]

export const gamesBy = (owner: PersonId) => games.filter((game) => game.owner === owner)
