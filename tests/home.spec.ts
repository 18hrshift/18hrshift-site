import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { games } from '@/config/games'
import { hasProfile, people, teamOrder } from '@/config/people'
import { gamesPage, home, site, teamPage } from '@/config/site'
import { featuredItems, ownersOf, playLabel, spotlightGame } from '@/lib/content'
import { youtubeWatchUrl } from '@/lib/youtube'
import { jsonLdNodes } from './helpers'

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
})

test('hero, players and origin story render from config', async ({ page }) => {
  const h1 = page.getByRole('heading', { level: 1 })
  for (const line of home.hero.title) await expect(h1).toContainText(line)
  await expect(page.getByText(home.hero.body)).toBeVisible()
  await expect(page.getByRole('link', { name: home.hero.primary.label })).toHaveAttribute('href', home.hero.primary.href)

  const players = page.locator('#players')
  await expect(players.getByRole('article')).toHaveCount(teamOrder.length)
  for (const id of teamOrder) {
    const member = people[id]
    const card = players.getByRole('article', { name: member.name })
    await expect(card).toContainText(member.initials)
    await expect(card).toContainText(member.title)
    await expect(card.getByRole('link')).toHaveCount(1)
    if (hasProfile(member)) {
      await expect(card.getByRole('img', { name: member.avatar.alt })).toBeVisible()
      await expect(card).toContainText(member.line)
      await expect(card.getByRole('link', { name: new RegExp(`${member.firstName}’s page`) })).toHaveAttribute('href', member.page)
    } else {
      // No profile page or avatar yet: initials in the portrait, a link to the team page.
      await expect(card.getByRole('img')).toHaveCount(0)
      await expect(card).toContainText(member.focus)
      await expect(card.getByRole('link', { name: new RegExp(home.players.teamLink) })).toHaveAttribute('href', `${teamPage.path}#${id}`)
    }
  }
  await players.getByRole('link', { name: /Joe’s page/ }).click()
  await expect(page).toHaveURL(/\/joe$/)
  await page.goBack()

  await expect(players.getByText(home.players.origin)).toBeVisible()
  await expect(players.getByText(home.players.originMore)).toBeVisible()
})

test('featured work links to the real thing and tags each card with its owner', async ({ page }) => {
  const cards = page.locator('#work .featured-card')
  const items = featuredItems()
  await expect(cards).toHaveCount(items.length)
  for (const [index, entry] of items.entries()) {
    const { item } = entry
    const card = cards.nth(index)
    await expect(card.getByRole('heading', { level: 3 })).toContainText(item.name)
    for (const [tag, owner] of ownersOf(entry).entries()) {
      await expect(card.locator('.owner-tag').nth(tag)).toContainText(people[owner].initials)
      await expect(card.locator('.owner-tag').nth(tag)).toContainText(people[owner].firstName)
    }
    if (item.url) {
      const link = card.getByRole('link', { name: new RegExp(item.name) })
      await expect(link).toHaveAttribute('href', item.url)
      await expect(link).toHaveAttribute('target', '_blank')
    }
  }
})

test('the spotlight above featured work shows its game, line, trailer and links from config', async ({ page }) => {
  const game = spotlightGame()
  const spotlight = page.getByRole('article', { name: game.name, exact: true })
  await expect(spotlight).toContainText(home.featured.spotlight.flag)
  await expect(spotlight).toContainText(home.featured.spotlight.line)
  await expect(spotlight).toContainText(game.status)
  await expect(spotlight.locator('.owner-tag').first()).toContainText(people[game.owners[0]].firstName)
  await expect(spotlight.getByRole('img', { name: game.image!.alt })).toBeVisible()
  expect(game.url, 'the spotlit game has somewhere to play it').toBeTruthy()
  const play = spotlight.getByRole('link', { name: new RegExp(`^${playLabel(game)}`) })
  await expect(play).toHaveAttribute('href', game.url!)
  await expect(play).toHaveAttribute('target', '_blank')
  if (game.trailer) {
    const watchUrl = youtubeWatchUrl(game.trailer.youtubeId)
    await expect(spotlight.getByRole('link', { name: new RegExp(`^${gamesPage.trailer.youtube}`) })).toHaveAttribute('href', watchUrl)
    await expect(spotlight.getByRole('link', { name: `${gamesPage.trailer.play}: ${game.name}, ${game.trailer.length}` })).toHaveAttribute('href', watchUrl)
  }
  // It leads the section, above the grid.
  const order = await page.locator('#work').evaluate((section) => [...section.querySelectorAll('.spotlight, .featured-grid')].map((el) => el.className))
  expect(order[0]).toMatch(/spotlight/)
})

test('the games strip links every game to its card on /games', async ({ page }) => {
  const strip = page.locator('#games')
  const links = strip.locator('.mini-cart-link')
  await expect(links).toHaveCount(games.length)
  for (const [index, game] of games.entries()) {
    await expect(links.nth(index)).toHaveAttribute('href', `/games#${game.id}`)
    await expect(links.nth(index)).toContainText(game.name)
    await expect(links.nth(index)).toContainText(game.status)
  }
  await links.nth(2).click()
  await expect(page).toHaveURL(new RegExp(`/games#${games[2].id}$`))
  await expect(page.locator(`#${games[2].id}`)).toBeInViewport()
})

test('the lab teaser and contact lead somewhere real', async ({ page }) => {
  await expect(page.getByRole('link', { name: new RegExp(home.lab.link) })).toHaveAttribute('href', '/lab')
  const contact = page.locator('#contact')
  await expect(contact.getByRole('link', { name: site.email, exact: true })).toHaveAttribute('href', `mailto:${site.email}`)
  await expect(contact.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', site.github)
})

test('Organization JSON-LD names the founders and every team member by stable @id', async ({ page }) => {
  const nodes = await jsonLdNodes(page)
  const org = nodes.find((node) => node['@type'] === 'Organization')
  expect(org).toMatchObject({
    '@id': 'https://18hrshift.com/#org',
    name: site.name,
    url: site.url,
    founder: [{ '@id': 'https://18hrshift.com/john#person' }, { '@id': 'https://18hrshift.com/joe#person' }],
    member: [{ '@id': 'https://18hrshift.com/john#person' }, { '@id': 'https://18hrshift.com/joe#person' }, { '@id': 'https://18hrshift.com/team#max' }],
    sameAs: [site.github],
  })
  for (const id of ['john', 'joe'] as const) {
    expect(nodes.find((node) => node['@id'] === `https://18hrshift.com/${id}#person`)).toMatchObject({
      '@type': 'Person',
      name: people[id].name,
      jobTitle: people[id].title,
      url: `https://18hrshift.com/${id}`,
      worksFor: { '@id': 'https://18hrshift.com/#org' },
    })
  }
  // Max has no profile page or photo yet: no url, image or sameAs.
  const max = nodes.find((node) => node['@id'] === 'https://18hrshift.com/team#max')
  expect(max).toMatchObject({ '@type': 'Person', name: people.max.name, jobTitle: people.max.title, worksFor: { '@id': 'https://18hrshift.com/#org' } })
  for (const key of ['url', 'image', 'sameAs']) expect(max).not.toHaveProperty(key)
})

test('the tag ticker scrolls, and its checkbox pauses it without JavaScript state', async ({ page }) => {
  const track = page.locator('.ticker-track').first()
  await expect(track.locator('li')).toHaveText([...home.tags])
  const playState = () => track.evaluate((el) => getComputedStyle(el).animationPlayState)
  expect(await track.evaluate((el) => getComputedStyle(el).animationName)).toBe('ticker')
  await page.mouse.move(0, 0)
  expect(await playState()).toBe('running')
  await page.getByText(home.tickerPause).click()
  await page.mouse.move(0, 0)
  await expect(page.locator('#ticker-pause')).toBeChecked()
  expect(await playState()).toBe('paused')
})

test('the origin story shows the photo of the two of them, stripped of metadata', async ({ page }) => {
  const photo = home.players.originPhoto
  const origin = page.locator('#players .origin')
  await expect(origin.getByRole('img', { name: photo.alt })).toBeVisible()
  await expect(origin.locator('figcaption')).toHaveText(photo.caption)

  // The served file carries no EXIF (camera, time, GPS), color profile, XMP or IPTC block.
  const bytes = readFileSync(join(process.cwd(), 'public', photo.src)).toString('latin1')
  for (const marker of ['Exif\0\0', 'ICC_PROFILE', 'http://ns.adobe.com/xap', 'Photoshop 3.0']) expect(bytes).not.toContain(marker)
})
