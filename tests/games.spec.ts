import { test, expect } from '@playwright/test'
import { games, gamesBy, imageLabels } from '@/config/games'
import { people } from '@/config/people'
import { gamesPage } from '@/config/site'
import { playLabel } from '@/lib/content'
import { youtubeEmbedUrl, youtubeWatchUrl } from '@/lib/youtube'

test('every configured game has an honest card with a labeled image (or a title screen) and a play link, or what is coming instead', async ({ page }) => {
  await page.goto('/games', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { level: 1 })).toContainText(gamesPage.title.join(''))
  for (const game of games) {
    const card = page.getByRole('article', { name: new RegExp(`^${game.name}`) })
    await expect(card).toHaveAttribute('id', game.id)
    await expect(card.getByRole('heading', { level: 2 })).toContainText(game.name)
    await expect(card).toContainText(game.line)
    await expect(card).toContainText(game.status)
    await expect(card).toContainText(game.genre)
    await expect(card.locator('.owner-tag')).toHaveCount(game.owners.length)
    for (const [index, owner] of game.owners.entries()) await expect(card.locator('.owner-tag').nth(index)).toContainText(people[owner].firstName)
    if (game.nameNote) await expect(card).toContainText(game.nameNote)
    if (game.note) await expect(card).toContainText(game.note)

    if (game.image) {
      const label = imageLabels[game.image.kind]
      const image = card.getByRole('img', { name: game.image.alt })
      expect(game.image.alt.startsWith(`${label}: `), `${game.name} alt text says what the image is`).toBe(true)
      await image.scrollIntoViewIfNeeded()
      await expect(image).toBeVisible()
      expect(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0), `${game.name} image loads`).toBe(true)
      await expect(card.locator('figcaption')).toHaveText(label)
    } else {
      await expect(card.getByRole('img')).toHaveCount(0)
      await expect(card.locator('.title-screen-name')).toHaveText(game.name)
      await expect(card.locator('figcaption')).toHaveText(gamesPage.noImageLabel)
    }

    if (game.url) {
      const play = card.getByRole('link', { name: new RegExp(`^${playLabel(game)} ${game.name}`) })
      await expect(play).toHaveAttribute('href', game.url)
      await expect(play).toHaveAttribute('target', '_blank')
      await expect(play).toHaveAttribute('rel', /noopener/)
    } else {
      await expect(card.getByRole('link')).toHaveCount(0)
      await expect(card.locator('.cartridge-play')).toHaveText(game.comingSoon!)
    }
  }
})

test('a game with more to say folds how it plays into its card, closed until asked', async ({ page }) => {
  const explained = games.filter((game) => game.about)
  expect(explained.length).toBeGreaterThan(0)
  await page.goto('/games', { waitUntil: 'networkidle' })
  for (const game of explained) {
    const card = page.getByRole('article', { name: new RegExp(`^${game.name}`) })
    const about = card.locator('details.cartridge-about')
    await expect(about).not.toHaveAttribute('open')
    for (const point of game.about!) await expect(about.getByText(point, { exact: true })).toBeHidden()
    await about.getByText(gamesPage.aboutLabel, { exact: true }).click()
    await expect(about).toHaveAttribute('open')
    for (const point of game.about!) await expect(about.getByText(point, { exact: true })).toBeVisible()
  }
})

test('every game has a unique id, at least one known lead, and an image under any trailer', () => {
  expect(new Set(games.map((game) => game.id)).size).toBe(games.length)
  for (const game of games) {
    expect(game.owners.length, game.id).toBeGreaterThan(0)
    for (const owner of game.owners) expect(Object.keys(people), game.id).toContain(owner)
    if (game.trailer) expect(game.image, `${game.id} has a poster for its trailer`).toBeTruthy()
    if (game.image) expect(game.image.src).toBe(`/games/${game.id}.webp`)
  }
})

test('a game led by two people is listed under both of them', () => {
  const coLed = games.filter((game) => game.owners.length > 1)
  expect(coLed.length).toBeGreaterThan(0)
  for (const game of coLed) for (const owner of game.owners) expect(gamesBy(owner).map((item) => item.id)).toContain(game.id)
})

test('a game with a trailer plays it in place, and loads nothing from YouTube until asked', async ({ page }) => {
  const withTrailer = games.filter((game) => game.trailer)
  expect(withTrailer.length).toBeGreaterThan(0)
  const youtube: string[] = []
  page.on('request', (request) => { if (/youtube|ytimg|googlevideo/.test(request.url())) youtube.push(request.url()) })
  // Keep the run offline: the player's own page is YouTube's to test, not ours.
  await page.route(/youtube-nocookie\.com/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>player</title>' }))
  await page.goto('/games', { waitUntil: 'networkidle' })
  for (const game of withTrailer) {
    const { youtubeId, title, length } = game.trailer!
    const card = page.getByRole('article', { name: new RegExp(`^${game.name}`) })
    const poster = card.getByRole('link', { name: `${gamesPage.trailer.play}: ${game.name}, ${length}` })
    await expect(poster).toHaveAttribute('href', youtubeWatchUrl(youtubeId))
    await expect(poster.getByRole('img', { name: game.image!.alt })).toBeVisible()
    await expect(card.locator('iframe')).toHaveCount(0)
    expect(youtube, 'no YouTube request before the trailer is asked for').toEqual([])

    await poster.click()
    const player = card.locator('iframe')
    await expect(player).toHaveAttribute('src', youtubeEmbedUrl(youtubeId))
    await expect(player).toHaveAttribute('title', title)
    await expect(player).toBeFocused()
    await expect(card.locator('figcaption')).toBeHidden()
    expect(youtube.every((url) => url.startsWith('https://www.youtube-nocookie.com/'))).toBe(true)
  }
})
