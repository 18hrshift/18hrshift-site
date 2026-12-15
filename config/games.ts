// Every game in the cabinet. Copy and status come from each game's own README and
// status docs; keep them in step when a game changes. Each image says what it is
// (imageLabels below): gameplay captures are taken from the live sites by
// scripts/capture-sites.mjs. A game whose link isn't its own playable site (no public
// build yet, or a store page like itch.io) uses an image from its own project, cropped
// to 1440x900 and marked `fromTooling` so the capture script leaves it alone. A game
// with no approved image yet has none, and its card shows a title screen instead.

// scripts/capture-sites.mjs loads this file straight into Node, so it may only use
// type imports.
import type { PersonId } from './people'

// What each kind of game image is called: the label on its screen and the start of its alt text.
export const imageLabels = {
  gameplay: 'Gameplay capture',
  inEngine: 'In-engine capture',
  concept: 'Concept art',
} as const

export type GameImageKind = keyof typeof imageLabels

export type GameImage = { src: string; alt: string; width: number; height: number; kind: GameImageKind; fromTooling?: true }

type GameBase = {
  id: string
  name: string
  // Shown next to the name when the name itself is provisional.
  nameNote?: string
  genre: string
  line: string
  status: string
  // Who leads it, in display order. A co-led game lists each lead.
  owners: readonly [PersonId, ...PersonId[]]
  accent: 'accent' | 'blue' | 'orange' | 'magenta'
  bestOn?: string
  note?: string
  // How it plays, a few short lines folded into the card under gamesPage.aboutLabel.
  about?: readonly string[]
  image?: GameImage
  // A trailer on YouTube. The card's screen plays it in place, from youtube-nocookie.com,
  // and loads nothing from YouTube until someone asks for it (lib/youtube.ts). Needs an image for its poster.
  trailer?: { youtubeId: string; title: string; length: string }
}

// A game is playable now, with a link to play it, or not yet, with what is
// coming in place of that link. `playLabel` replaces gamesPage.play on the link
// when plain "Play" would undersell it, like a free demo.
export type Game = GameBase & (
  | { url: string; playLabel?: string; comingSoon?: never }
  | { url?: never; playLabel?: never; comingSoon: string }
)

// The image at public/games/<id>.webp, its alt text led by what kind of image it is.
const image = (id: string, kind: GameImageKind, alt: string): GameImage => ({
  src: `/games/${id}.webp`,
  alt: `${imageLabels[kind]}: ${alt}`,
  width: 1440,
  height: 900,
  kind,
})
const capture = (id: string, alt: string) => image(id, 'gameplay', alt)
const fromTooling = (game: GameImage): GameImage => ({ ...game, fromTooling: true })

export const games: readonly Game[] = [
  {
    id: 'biscayne',
    name: 'Sunken Assets',
    genre: 'Crime sim + roguelite',
    line: 'Miami Beach, 1983. Grandpa left you a strip mall and a mob debt. Run the shops, wash the mob’s money every week, and shoot your way through the Everglades.',
    status: 'In development',
    owners: ['john'],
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
    image: fromTooling(capture('biscayne', 'Collins Avenue by day, the pawn shop and the Suds City laundromat with tenants out front.')),
    trailer: { youtubeId: 'yh3nksGT9ZE', title: 'Sunken Assets trailer', length: '1:27' },
  },
  {
    id: 'co-op-fishing',
    name: 'Untitled co-op fishing game',
    genre: 'Co-op fishing sandbox',
    line: 'Six friends, one boat, a river that wants to kill you. A co-op fishing sandbox for up to six players with proximity voice, set on the Columbia River.',
    status: 'In development',
    owners: ['john', 'max'],
    comingSoon: 'No public build yet',
    accent: 'blue',
    image: fromTooling(image('co-op-fishing', 'inEngine', 'six crew members in rain gear, waders and hoodies lined up outside the derby hall.')),
  },
  {
    id: 'drunk-at-work',
    name: 'Drunk at Work',
    genre: 'Office brawler',
    line: 'A first-person office brawler. Sneak drinks without your coworkers snitching, fight HR, and face the Boss on day 20.',
    status: 'In development',
    owners: ['max'],
    comingSoon: 'No public build yet',
    accent: 'orange',
    image: fromTooling(image('drunk-at-work', 'concept', 'seven of the office coworkers, from the waist up.')),
  },
  {
    id: 'autoturret',
    name: 'AUTOTURRET',
    nameNote: 'Working title',
    genre: 'Checkpoint sim',
    line: 'You are an AI security turret at a regime’s checkpoint. Slow time nearly to a stop to decide, then watch what you did. Over three acts, the machine wakes up.',
    status: 'In design',
    owners: ['john'],
    comingSoon: 'No public build yet',
    accent: 'accent',
    image: fromTooling(image('autoturret', 'concept', 'the turret’s view of a train station checkpoint, with a target bracket on every traveler.')),
  },
  {
    id: 'grime-ever-after',
    name: 'Grime Ever After',
    genre: 'Cleaning sim',
    line: 'A first-person cleaning sim in a grubby fairy-tale kingdom. Cinderella does the real work behind her stepmother’s cleaning company.',
    status: 'Early development',
    owners: ['john'],
    comingSoon: 'No public build yet',
    accent: 'magenta',
  },
  {
    id: 'lucky-inheritance',
    name: 'Lucky Inheritance',
    genre: 'Casino tycoon',
    line: 'Restore your family’s casino empire, starting from a slot parlor in a gas station. Co-op for 2 to 4 players over LAN.',
    status: 'In development',
    owners: ['joe'],
    comingSoon: 'No public build yet',
    accent: 'magenta',
    note: 'All money in the game is fictional. No real-money gambling.',
  },
  {
    id: 'exponential-dead',
    name: 'Exponential Dead',
    genre: 'The math runner',
    line: 'A cute-macabre roguelite. Steer a skeleton horde through math gates, multiply it, then march it into oversized boss fights.',
    status: 'In development',
    owners: ['john'],
    url: 'https://ed.18hrshift.com',
    accent: 'magenta',
    bestOn: 'Desktop, mouse and keyboard',
    image: capture('exponential-dead', 'a tiny necromancer and a skeleton horde on a grave road, heading for two math gates.'),
  },
  {
    id: 'ruff-n-tumble',
    name: 'Ruff-n-Tumble',
    genre: 'Herding',
    line: 'A tactical herding journey. Lead three dogs, guide the herd across risky country and bring them home.',
    status: 'In development',
    owners: ['john'],
    url: 'https://ruffntumble.18hrshift.com',
    accent: 'orange',
    bestOn: 'Desktop, mouse and keyboard',
    image: capture('ruff-n-tumble', 'three dogs waiting for orders on the home farm.'),
  },
  {
    id: 'specter',
    name: 'Specter 1-1',
    genre: 'Gunship',
    line: 'A tactical gunship experiment set in an alternate Cold War. Orbit above the city, protect the squad on the ground, and carry your losses.',
    status: 'Playable prototype',
    owners: ['john'],
    url: 'https://c130.18hrshift.com',
    accent: 'blue',
    bestOn: 'Desktop, mouse and keyboard',
    image: capture('specter', 'the gunship’s targeting view over a city, with weapon and squad readouts.'),
  },
  {
    id: 'fourth-and-chalk',
    name: '4th & Chalk',
    nameNote: 'Working title',
    genre: 'Football deckbuilder',
    line: 'A roguelike deckbuilder about American football. Build a deck of play-call cards and coach your way through a high school season.',
    status: 'Early build',
    owners: ['john'],
    url: 'https://chalk.18hrshift.com',
    accent: 'accent',
    image: capture('fourth-and-chalk', 'a hand of play-call cards under the scoreboard on a chalkboard field.'),
  },
  {
    id: 'flagged',
    name: 'Flagged',
    genre: 'NFL rules game',
    line: 'What’s the call? Learn the NFL rulebook one real play at a time, with the league’s own ruling behind every answer.',
    status: 'Live',
    owners: ['john'],
    url: 'https://flagged.18hrshift.com',
    accent: 'accent',
    note: 'Independent fan project. Not affiliated with or endorsed by the NFL.',
    image: capture('flagged', 'the daily call, a real play drawn in chalk with the question underneath.'),
  },
  {
    id: 'gasguesser',
    name: 'GasGuesser',
    genre: 'Daily guessing game',
    line: 'Real American gas stations with the price signs hidden. Guess the posted price of regular or diesel.',
    status: 'Beta',
    owners: ['john'],
    url: 'https://gasguesser.18hrshift.com',
    accent: 'orange',
    image: capture('gasguesser', 'a real gas station photo with the price hidden and the guess slider below.'),
  },
  {
    id: 'spotslop',
    name: 'SpotSlop',
    genre: 'Real or AI?',
    line: 'Five photos a day: real or AI? After each guess, see the real photo next to its AI twin, then challenge a friend to the same five.',
    status: 'Live',
    owners: ['joe'],
    url: 'https://spotslop.art',
    accent: 'blue',
    bestOn: 'Phone or desktop',
    image: capture('spotslop', 'photo 1 of the daily five, a table with wooden spoons, above the Real photo and AI-generated buttons.'),
  },
  {
    id: 'sorter',
    name: 'Sorter',
    genre: 'Ranking game',
    line: 'Rank things by picking between two at a time. Fruit Sorter is the first game.',
    status: 'Live',
    owners: ['john'],
    url: 'https://sort.18hrshift.com',
    accent: 'orange',
    image: capture('sorter', 'two fruits head to head in a which-would-you-rather-eat matchup.'),
  },
]

export const gamesBy = (owner: PersonId) => games.filter((game) => game.owners.includes(owner))
