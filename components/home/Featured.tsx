import Image from 'next/image'
import { imageLabels } from '@/config/games'
import { home } from '@/config/site'
import { featuredItems, ownersOf, type FeaturedItem } from '@/lib/content'
import { TitleScreen } from '@/components/games/GameScreen'
import ProjectArtwork from '@/components/projects/ProjectArtwork'
import { ExternalLink, OwnerTags, SectionHead, Status } from '@/components/ui/primitives'
import { Spotlight } from './Spotlight'

// A game's image with its label (gameplay capture, in-engine capture or concept art),
// or its title screen; a project's own artwork.
function Art({ entry }: { entry: FeaturedItem }) {
  if (entry.type === 'project') return <ProjectArtwork project={entry.item} />
  const { image, name } = entry.item
  if (!image) return <TitleScreen name={name} />
  return (
    <>
      <Image className="featured-capture" src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 92vw, 60vw" />
      <span className="eyebrow project-capture-label">{imageLabels[image.kind]}</span>
    </>
  )
}

// One game spotlit wide on top, then mixed work, each card tagged with whose it is
// and linking straight to the real thing.
export function Featured() {
  const { featured } = home
  return (
    <section id="work" className="featured section-shell" aria-labelledby="featured-title">
      <SectionHead id="featured-title" eyebrow={featured.eyebrow} title={featured.title} tone="muted" aside={<p>{featured.aside}</p>} />
      <Spotlight />
      <ul className="featured-grid">
        {featuredItems().map((entry) => {
          const { item } = entry
          const kind = entry.type === 'game' ? entry.item.genre : entry.item.kind
          const summary = entry.type === 'game' ? entry.item.line : entry.item.summary
          return (
            <li key={item.id} className={`featured-card featured-card--${item.id}`}>
              <div className="featured-art"><Art entry={entry} /></div>
              <div className="featured-info">
                <div className="featured-tags">
                  <span className="eyebrow featured-kind">{kind}</span>
                  <OwnerTags owners={ownersOf(entry)} />
                </div>
                <h3 className="featured-name">
                  {item.url
                    ? <ExternalLink className="featured-link" href={item.url}>{item.name} <span aria-hidden="true">↗</span></ExternalLink>
                    : item.name}
                </h3>
                <p className="featured-summary">{summary}</p>
                {item.status && <Status>{item.status}</Status>}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
