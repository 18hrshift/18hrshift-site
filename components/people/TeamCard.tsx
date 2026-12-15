import Link from 'next/link'
import { hasProfile, type TeamMember } from '@/config/people'
import { teamPage } from '@/config/site'

// One person on the team page: initials, name, title and what they cover, with a link
// to their profile page when they have one.
export function TeamCard({ member }: { member: TeamMember }) {
  const headingId = `team-${member.id}`
  return (
    <article id={member.id} className={`team-card player-card--${member.accent}`} aria-labelledby={headingId}>
      <span className="eyebrow player-initials">{member.initials}</span>
      <h2 id={headingId} className="team-name">{member.name}</h2>
      <p className="eyebrow team-title">{member.title}</p>
      <p className="team-focus">{member.focus}</p>
      {hasProfile(member) && (
        <Link className="team-link" href={member.page}>{teamPage.profileLink(member.firstName)} <span aria-hidden="true">→</span></Link>
      )}
    </article>
  )
}
