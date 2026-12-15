// Site identity, navigation, contact and page copy. Components read these
// values; none of this text should be typed anywhere else.

import { blogZone } from './blog-zone'
import { people, playerOrder, teamOrder, type PlayerId } from './people'
import { siteOrigin } from './origin'

// Full names are spelled once, in config/people.ts. Copy that names anyone on the
// team reads them from there, so a fix to a name is a one-line change.
const john = people.john.name
const joe = people.joe.name
const founders = `${john} and ${joe}`
const teamNames = teamOrder.map((id) => people[id].name)
// "A, B and C"
const team = `${teamNames.slice(0, -1).join(', ')} and ${teamNames.at(-1)}`
const teamPath = '/team'

export const site = {
  name: '18HRSHIFT',
  tagline: 'Ideas don’t clock out.',
  description: `18HRSHIFT is a game studio: ${team}. Three gamers, internet native and AI native, building games first, plus music tools, platforms and odd experiments, out in the open.`,
  url: siteOrigin,
  locale: 'en_US',
  email: 'admin@18hrshift.com',
  github: 'https://github.com/18hrshift',
  socialLinks: [
    { label: 'itch.io', href: 'https://18hrshift.itch.io/' },
    { label: 'X', href: 'https://x.com/18hrshift' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/18hrshift/' },
  ],
  nav: [
    { label: 'Games', href: '/games' },
    { label: 'Lab', href: '/lab' },
    { label: 'Side quests', href: '/side-quests' },
    { label: 'Blog', href: blogZone.path },
    { label: 'Team', href: teamPath },
    ...playerOrder.map((id) => ({ label: people[id].firstName, href: people[id].page })),
  ],
  contactLink: { label: 'Build with us', href: '/#contact' },
  headerNote: ['Three players.', 'One long shift.'],
  footerNote: 'Always a work in progress.',
  menu: { open: 'Menu +', close: 'Close −' },
  skipLink: 'Skip to content',
  homeLabel: 'Home',
} as const

export const home = {
  metaTitle: `${site.name} | ${site.tagline}`,
  description: site.description,
  hero: {
    eyebrow: 'Now playing',
    credit: teamNames.join(' + '),
    title: ['Ideas don’t', 'clock out.'],
    body: `18HRSHIFT is a game studio: ${team}, three lifelong gamers. Internet native from the start, AI native now. We use AI to go from idea to working thing in days, then put it out in the open to see what sticks. Games first, plus music tools, platforms and odd experiments. Collaborators welcome.`,
    primary: { label: 'Play the games', href: '/games' },
    secondary: { label: 'Meet the players', href: '#players' },
  },
  tags: ['Internet native', 'AI native', 'Gamers', 'Music', 'Builders', 'Open to collabs'],
  tickerLabel: 'What we’re about',
  tickerPause: 'Pause motion',
  players: {
    eyebrow: '01 / Meet the players',
    title: ['Three players.', 'One shift.'],
    mode: 'Co-op mode',
    readyLabel: 'Ready',
    // The card of a team member with no profile page links to their entry on the team page.
    teamLink: 'On the team page',
    originEyebrow: 'Origin story',
    originTitle: 'Long-time best friends.',
    origin: 'We grew up in suburban Long Island playing video games and tinkering with electronics. We both dabbled in code and it never quite stuck. Agentic coding brought us back, to finally understand the machines we’ve always loved.',
    originMore: `${people.max.firstName}, a long-time friend of us both and just as much of a gamer, makes it three.`,
    // Converted to sRGB and saved with no metadata (no EXIF, location or color profile).
    originPhoto: {
      src: '/people/joe-and-john-hike.jpg',
      alt: 'Joe and John grinning in a selfie on a snowy wooded trail, beside a blue trail marker.',
      width: 960,
      height: 1280,
      caption: 'Co-op, offline.',
    },
  },
  featured: {
    eyebrow: '02 / Featured work',
    title: ['Out of our heads.', 'Into the open.'],
    aside: 'Games first. Then the platforms, a podcast and ideas we couldn’t leave alone.',
    // The wide lead card above the grid: one game from config/games.ts with its trailer
    // (or capture), play link and trailer link. Its name, genre, status and links come
    // from the game's entry; only the flag and the line are written here.
    spotlight: {
      game: 'biscayne',
      flag: 'Free demo out now',
      line: 'Miami Beach, 1983. Grandpa left you a strip mall and a mob debt. The whole first act is free to play in your browser.',
    },
    // Mixed on purpose: `game` ids come from config/games.ts, `project` ids from config/projects.ts.
    // Games lead; the rest of the work follows.
    items: [
      { type: 'game', id: 'co-op-fishing' },
      { type: 'game', id: 'fourth-and-chalk' },
      { type: 'game', id: 'exponential-dead' },
      { type: 'project', id: 'power-hour-club' },
      { type: 'project', id: 'hairraiser' },
      { type: 'project', id: 'nybec' },
      { type: 'project', id: 'aah' },
      { type: 'project', id: 'embersave' },
    ],
  },
  games: {
    eyebrow: '03 / The cabinet',
    title: ['Press start.'],
    aside: 'Some you can play in a browser now. Some are early builds, and some are still in design. Every card says which.',
    link: 'See every game',
    countLabel: 'games',
    listLabel: 'Games in the cabinet',
  },
  lab: {
    eyebrow: '04 / The lab',
    title: ['Break things', 'on purpose.'],
    body: 'Three real-time experiments you can push around, plus the systems that keep everything running.',
    still: {
      src: '/lab/liquid-chrome.webp',
      alt: 'A still from the lab: the liquid chrome sculpture, rendered in the browser.',
      width: 1280,
      height: 800,
    },
    stillCaption: 'A still. The real thing renders live.',
    link: 'Enter the lab',
  },
  contact: {
    eyebrow: '05 / Build with us',
    title: ['Got an idea?', 'Let’s build it.'],
    body: 'Not a sales pitch. If you’re making something fun and want company, or you have an idea that won’t leave you alone, say hi.',
    emailLabel: 'Start a conversation at',
    pileLink: { label: 'Or grab one of our side quests', href: '/side-quests' },
  },
} as const

export const gamesPage = {
  path: '/games',
  metaTitle: 'Games',
  description: `Every 18HRSHIFT game in one place, by ${team}: the games in development and the browser games you can play now.`,
  eyebrow: 'Games',
  title: ['The', 'cabinet.'],
  intro: 'The games we’re building, and the ones you can play in a browser now. Every image says what it is: a gameplay capture, an in-engine capture or concept art. The status labels are honest: some are close to done, some are early builds, some are still in design.',
  play: 'Play',
  // A game with a `trailer` plays it in place on its card's screen; the YouTube link is for elsewhere.
  trailer: { play: 'Watch the trailer', youtube: 'Watch on YouTube' },
  aboutLabel: 'How it plays',
  // The screen of a game with no approved image yet: its name, and this label.
  noImageLabel: 'No captures yet',
  listLabel: 'All games',
} as const

// The team page: everyone on the team with their title and what they cover.
export const teamPage = {
  path: teamPath,
  metaTitle: 'Team',
  description: `The 18HRSHIFT team: ${team}. Three long-time friends and lifelong gamers making games.`,
  eyebrow: 'Team',
  title: ['The', 'team.'],
  intro: 'Three long-time friends and lifelong gamers, making games as 18HRSHIFT.',
  listLabel: 'The team',
  profileLink: (firstName: string) => `${firstName}’s page`,
} as const

export const labPage = {
  path: '/lab',
  metaTitle: 'The lab',
  description: 'Real-time Three.js experiments you can play with, and the systems 18HRSHIFT runs underneath: Bedrock SQL, an OpenWrt network and the home lab.',
  eyebrow: 'The lab',
  tag: 'EXPERIMENT IN PUBLIC',
  title: ['Less talk.', 'More play.'],
  intro: 'The browser is a canvas. This one is yours to mess with. Pick a world, change the rules, then look under the hood at the systems we run ourselves.',
  experiments: 'Experiments',
  systems: {
    eyebrow: 'Under the surface',
    title: 'Systems',
    aside: 'We build the systems behind the experience, too.',
  },
} as const

// The idea pile (config/ideas.ts), called Side quests on the site.
export const ideasPage = {
  path: '/side-quests',
  metaTitle: 'Side quests',
  description: `Half-built games, shelved apps and napkin sketches from ${founders}. Some will come back, and some are up for grabs.`,
  eyebrow: 'Side quests',
  title: ['Side', 'quests.'],
  intro: 'Not everything ships. This is where the rest lives: half-built games, shelved apps and napkin sketches. Some of these will come back. If one grabs you, say hi and let’s build it together.',
  legendLabel: 'How far each one got',
  pileTitle: (firstName: string) => `${firstName}’s side quests`,
  visit: 'Take a look',
  profileLink: 'See all side quests',
} as const

// Labels shared by project cards, details and dialogs.
export const projectCopy = {
  captureLabel: 'Site capture',
  featuresHeading: 'What we built',
  closeDetails: 'Close project details',
  explore: 'Explore',
} as const

// Shared labels for the player profile pages (/john, /joe).
export const profileCopy = {
  eyebrow: 'Player profile',
  photoLabel: 'IRL',
  quoteLabel: 'Hot take',
  links: 'Links',
} as const

export type ProfileSection =
  | { id: string; title: string; kind: 'projects'; projects: readonly string[] }
  | { id: string; title: string; kind: 'games' }
  | { id: string; title: string; kind: 'systems' }
  // The person's idea pile from config/ideas.ts, after any `lead` projects.
  | { id: string; title: string; kind: 'ideas'; lead?: readonly string[] }

// One entry per person page; the path is the person's `page` in config/people.ts.
// Sections render in order. A games or ideas section is left out while it would be empty.
export const profilePages: Readonly<Record<PlayerId, { metaTitle: string; description: string; sections: readonly ProfileSection[] }>> = {
  john: {
    metaTitle: john,
    description: `${john}, ${people.john.title} of 18HRSHIFT. His games, Hairraiser, the Andrew Asks How podcast, the systems he runs and his side quests.`,
    sections: [
      { id: 'show', title: 'The show', kind: 'projects', projects: ['aah'] },
      { id: 'platform', title: 'The platform', kind: 'projects', projects: ['hairraiser'] },
      { id: 'games', title: 'His games', kind: 'games' },
      { id: 'systems', title: 'Systems', kind: 'systems' },
      { id: 'ideas', title: 'Side quests', kind: 'ideas', lead: ['embersave'] },
    ],
  },
  joe: {
    metaTitle: joe,
    description: `${joe}, ${people.joe.title} of 18HRSHIFT. OurTV, SpotSlop, Power Hour Club, NYBEC Tracker, the Marginalia reading app, a Nintendo DS fan translation and a long list of side quests.`,
    sections: [
      { id: 'live', title: 'Live now', kind: 'projects', projects: ['ourtv', 'power-hour-club', 'nybec'] },
      { id: 'games', title: 'His games', kind: 'games' },
      { id: 'works', title: 'In the works', kind: 'projects', projects: ['marginalia', 'ouran'] },
      { id: 'ideas', title: 'Side quests', kind: 'ideas' },
    ],
  },
}

export const notFoundPage = {
  title: ['Game over.', 'Continue?'],
  body: 'This page doesn’t exist. Maybe it never did.',
  home: 'Back to the start',
  games: 'Play something instead',
} as const
