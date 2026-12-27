import { test, expect } from '@playwright/test'
test.use({ launchOptions: { args: ['--disable-http2'] } })

test('artistic pointer effects respond on desktop and stop with reduced motion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/business')
  const hero = page.locator('.business-hero-visual')
  const original = await hero.evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.move(1100, 400)
  await expect(page.locator('.business-page')).toHaveClass(/art-pointer-active/)
  await expect.poll(() => hero.evaluate((el) => getComputedStyle(el).transform)).not.toBe(original)
  await page.screenshot({ path: 'test-results/business-art-desktop.png', fullPage: false })
  const card = page.locator('.business-card').first()
  await card.scrollIntoViewIfNeeded()
  const box = await card.boundingBox()
  expect(box).toBeTruthy()
  await page.mouse.move(box!.x + box!.width * 0.75, box!.y + box!.height * 0.3)
  await expect(card).toHaveClass(/is-tilting/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.business-stardust')).toBeHidden()
  expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
  await page.mouse.move(200, 200)
  expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
  await expect(page.locator('.business-stardust')).toBeHidden()
  expect(errors).toEqual([])
})

test('funnel changes shape and economics, and scroll effects work on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/business')
  await expect(page.locator('main')).not.toContainText('فاز')
  const funnel = page.locator('#growth-lab')
  await funnel.scrollIntoViewIfNeeded()
  await expect(funnel).toHaveClass(/is-revealed/)
  const path = funnel.locator('svg path').nth(1)
  const before = await path.getAttribute('d')
  await page.getByRole('button', { name: 'خرید آسان‌تر', exact: true }).click()
  await expect(funnel.locator('.growth-results')).toContainText('90')
  expect(await path.getAttribute('d')).not.toBe(before)
  await page.getByRole('button', { name: /اشتیاق/ }).click()
  await expect(funnel.locator('.funnel-hint')).toContainText('تردید')
  await page.screenshot({ path: 'test-results/business-funnel-mobile.png', fullPage: false })
  await page.getByLabel('بازدید فرضی', { exact: true }).fill('0')
  await expect(funnel.locator('.growth-results')).toContainText('قابل محاسبه نیست')
  await page.getByLabel('بازدید فرضی', { exact: true }).fill('-1')
  await expect(funnel.getByRole('alert')).toBeVisible()
  const progress = await page.locator('.business-reading-track span').getAttribute('style')
  expect(progress).not.toContain('scaleX(0)')
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    ),
  ).toBeTruthy()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await funnel.evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s')
  expect(errors).toEqual([])
})
