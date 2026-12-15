import { people, teamOrder } from '@/config/people'
import { teamPage } from '@/config/site'
import { pageMetadata } from '@/lib/metadata'
import { TeamCard } from '@/components/people/TeamCard'
import { DisplayTitle } from '@/components/ui/primitives'
import '@/styles/people.css'

export const metadata = pageMetadata({ title: teamPage.metaTitle, description: teamPage.description, path: teamPage.path })

export default function TeamPage() {
  return (
    <>
      <header className="page-header section-shell">
        <p className="eyebrow section-eyebrow">{teamPage.eyebrow} / {String(teamOrder.length).padStart(2, '0')}</p>
        <h1 className="page-title"><DisplayTitle lines={teamPage.title} /></h1>
        <p className="page-intro">{teamPage.intro}</p>
      </header>
      <section className="section-shell team" aria-label={teamPage.listLabel}>
        <div className="team-grid">
          {teamOrder.map((id) => <TeamCard key={id} member={people[id]} />)}
        </div>
      </section>
    </>
  )
}
