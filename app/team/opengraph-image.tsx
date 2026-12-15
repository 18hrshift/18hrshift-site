import { people, teamOrder } from '@/config/people'
import { teamPage } from '@/config/site'
import { ogContentType, ogSize, renderOg } from '@/lib/og'

const names = teamOrder.map((id) => people[id].name)

export const size = ogSize
export const contentType = ogContentType
export const alt = `The 18HRSHIFT team: ${names.join(', ')}.`

export default function OgImage() {
  return renderOg({ eyebrow: `${teamPage.eyebrow} / ${teamOrder.length}`, title: teamPage.title, footer: names.join(' / ') })
}
