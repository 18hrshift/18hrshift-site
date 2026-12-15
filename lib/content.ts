// Small read helpers over config. They throw on a bad id so a typo fails the build.

import { games, type Game } from '@/config/games'
import { playerStatLabels, type PersonId, type PlayerStats } from '@/config/people'
import { projectById, type Project } from '@/config/projects'
import { gamesPage, home } from '@/config/site'

export type FeaturedItem = { type: 'game'; item: Game } | { type: 'project'; item: Project }

export function gameById(id: string): Game {
  const game = games.find((item) => item.id === id)
  if (!game) throw new Error(`Unknown game id "${id}" in config.`)
  return game
}

// Who leads a featured item: a game can have several leads, a project has one owner.
export const ownersOf = (entry: FeaturedItem): readonly PersonId[] => (entry.type === 'game' ? entry.item.owners : [entry.item.owner])

// The words on a game's play link: its own label (a free demo, say) or plain "Play".
export const playLabel = (game: Game) => game.playLabel ?? gamesPage.play

// The game in the home page's wide lead card above the featured grid.
export const spotlightGame = () => gameById(home.featured.spotlight.game)

export function featuredItems(): FeaturedItem[] {
  return home.featured.items.map((entry) =>
    entry.type === 'game' ? { type: 'game', item: gameById(entry.id) } : { type: 'project', item: projectById(entry.id) },
  )
}

// The stats that have a value, in display order, with their labels. A list
// reads as one comma-separated answer under the plural label.
export function filledStats(stats: PlayerStats): { key: keyof PlayerStats; label: string; value: string }[] {
  return (Object.keys(playerStatLabels) as (keyof PlayerStats)[]).flatMap((key) => {
    const raw = stats[key]
    const answers = (typeof raw === 'string' ? [raw] : (raw ?? [])).map((answer) => answer.trim()).filter(Boolean)
    if (answers.length === 0) return []
    const [one, many] = playerStatLabels[key]
    return [{ key, label: answers.length > 1 ? many : one, value: answers.join(', ') }]
  })
}
