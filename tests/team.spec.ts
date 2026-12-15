import { test, expect } from '@playwright/test'
import { hasProfile, people, teamOrder } from '@/config/people'
import { site, teamPage } from '@/config/site'

test.beforeEach(async ({ page }) => {
  await page.goto(teamPage.path, { waitUntil: 'networkidle' })
})

test('the team page lists everyone with their title and what they cover', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText(teamPage.title.join(''))
  await expect(page.getByText(teamPage.intro)).toBeVisible()
  const cards = page.getByRole('region', { name: teamPage.listLabel }).getByRole('article')
  await expect(cards).toHaveCount(teamOrder.length)
  for (const [index, id] of teamOrder.entries()) {
    const member = people[id]
    const card = cards.nth(index)
    await expect(card).toHaveAttribute('id', id)
    await expect(card.getByRole('heading', { level: 2 })).toHaveText(member.name)
    await expect(card).toContainText(member.title)
    await expect(card).toContainText(member.focus)
    // No photos or avatars on the team page.
    await expect(card.getByRole('img')).toHaveCount(0)
    if (hasProfile(member)) await expect(card.getByRole('link')).toHaveAttribute('href', member.page)
    else await expect(card.getByRole('link')).toHaveCount(0)
  }
})

test('the nav links to the team page', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav.getByRole('link', { name: 'Team', exact: true })).toHaveAttribute('href', teamPage.path)
  await expect(nav.getByRole('link', { name: 'Team', exact: true })).toHaveAttribute('aria-current', 'page')
  expect(site.nav.some((item) => item.href === teamPage.path)).toBe(true)
})
