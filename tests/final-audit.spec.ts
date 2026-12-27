import { test, expect } from '@playwright/test'

test.use({ launchOptions: { args: ['--disable-http2'] } })

test('four-phase delivery pages work on desktop and mobile', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/business', '/delivery', '/policies', '/how-it-works']) {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page.locator('main h1')).toBeVisible()
      const fits = await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      )
      expect(fits, `${path} at ${width}px must not overflow`).toBeTruthy()
    }
  }
  expect(errors).toEqual([])
  await page.goto('/delivery')
  await expect(page.locator('main tbody tr')).toHaveCount(32)
  await page.screenshot({ path: 'test-results/delivery-mobile.png', fullPage: true })
})

test('business tools validate inputs and support keyboard selection', async ({ page }) => {
  await page.goto('/business')
  const bmc = page.locator('#canvas [role="button"]').nth(1)
  await bmc.focus()
  await page.keyboard.press('Space')
  await expect(bmc).toHaveAttribute('aria-pressed', 'true')
  await page.getByLabel('بازدید فرضی', { exact: true }).fill('-1')
  await expect(page.getByRole('alert')).toContainText('بازدید باید عدد صحیح')
  await page.getByLabel('بازدید فرضی', { exact: true }).fill('1000')
  await expect(page.getByRole('status').filter({ hasText: 'خرید برآوردی' })).toContainText('24')
  const scenarioRows = page.locator('#delivery tbody tr')
  await expect(scenarioRows).toHaveCount(12)
  await scenarioRows.first().locator('summary').click()
  await expect(scenarioRows.first()).toContainText('ایجاد حساب و نشست')
})
