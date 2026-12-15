import Image from 'next/image'
import Link from 'next/link'
import { hasProfile, type TeamMember } from '@/config/people'
import { home, teamPage } from '@/config/site'
import { PlayerStats } from './PlayerStats'

// One slot of the character select: avatar, name, title, line, stats and where to go
// next. A team member with no profile page yet gets their initials in the portrait,
// what they cover as their line, and a link to their entry on the team page.
export function PlayerCard({ member }: { member: TeamMember }) {
  const headingId = `player-${member.id}`
  const player = hasProfile(member) ? member : null
  return (
    <article className={`player-card player-card--${member.accent}`} aria-labelledby={headingId}>
      <div className="player-card-top eyebrow">
        <span className="player-initials">{member.initials}</span>
        <span className="player-ready">{home.players.readyLabel}</span>
      </div>
      <div className={player ? 'player-avatar' : 'player-avatar player-avatar--none'}>
        <span className="player-corners" aria-hidden="true"><span /><span /><span /><span /></span>
        {player
          ? <Image src={player.avatar.src} alt={player.avatar.alt} width={player.avatar.width} height={player.avatar.height} sizes="(max-width: 700px) 70vw, 28vw" />
          : <span className="player-monogram" aria-hidden="true">{member.initials}</span>}
      </div>
      <h3 id={headingId} className="player-name">{member.name}</h3>
      <p className="eyebrow player-title">{member.title}</p>
      <p className="player-line">{player ? player.line : member.focus}</p>
      {player && <PlayerStats stats={player.stats} label={`${player.firstName}’s player stats`} />}
      {player
        ? <Link className="player-cta" href={player.page}>{player.firstName}’s page <span aria-hidden="true">→</span></Link>
        : <Link className="player-cta" href={`${teamPage.path}#${member.id}`}>{home.players.teamLink} <span aria-hidden="true">→</span></Link>}
    </article>
  )
}
