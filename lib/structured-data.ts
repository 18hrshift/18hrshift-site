// schema.org JSON-LD built from config. Stable @ids let the home page's
// Organization and each Person node point at each other across pages.

import { hasProfile, people, teamOrder, type Person, type TeamMember } from '@/config/people'
import { site, home, teamPage } from '@/config/site'

const absolute = (path: string) => new URL(path, site.url).toString()

// A player's @id hangs off their profile page; anyone else's off their team page entry.
export const ids = {
  organization: `${site.url}/#org`,
  person: (member: TeamMember) => (hasProfile(member) ? `${site.url}/${member.id}#person` : absolute(`${teamPage.path}#${member.id}`)),
}

const organizationRef = { '@id': ids.organization }

function organization() {
  return {
    '@type': 'Organization',
    '@id': ids.organization,
    name: site.name,
    url: site.url,
    email: site.email,
    description: home.description,
    slogan: site.tagline,
    founder: team().filter((member) => member.founder).map((member) => ({ '@id': ids.person(member) })),
    member: team().map((member) => ({ '@id': ids.person(member) })),
    sameAs: [site.github],
  }
}

const team = () => teamOrder.map((id) => people[id])

// A team member with no profile page gets no url, image or sameAs.
function person(member: TeamMember) {
  const profile = hasProfile(member) ? member : null
  return {
    '@type': 'Person',
    '@id': ids.person(member),
    name: member.name,
    jobTitle: member.title,
    ...(profile && { url: absolute(profile.page) }),
    ...(profile?.photo && { image: absolute(profile.photo.src) }),
    worksFor: organizationRef,
    ...(profile && profile.links.length > 0 && { sameAs: profile.links.map((link) => link.href) }),
    ...(profile?.knowsAbout && { knowsAbout: profile.knowsAbout }),
  }
}

export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organization(), ...team().map(person)],
  }
}

export function profileJsonLd(subject: Person, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': absolute(subject.page),
        url: absolute(subject.page),
        name: `${subject.name} | ${site.name}`,
        description,
        mainEntity: { '@id': ids.person(subject) },
      },
      person(subject),
      { '@type': 'Organization', '@id': ids.organization, name: site.name, url: site.url },
    ],
  }
}
