import { test, expect } from '@playwright/test'
test.use({ launchOptions: { args: ['--disable-http2'] } })

test('visible value analysis, real competitors, sequential headings and RTL tables', async ({
  page,
}) => {
  await page.goto('/business')
  await expect(page.getByRole('heading', { name: /ارزش کاربردی:/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /ارزش مبادله‌ای:/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /ارزش خرید:/ })).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'تحلیل واسطه‌گری و ارزش‌آفرینی پلتفرم' }),
  ).toBeVisible()
  const matrix = page.locator('.competitor-matrix')
  for (const name of ['Alibaba.com', 'باسلام', 'دیجی‌کالا'])
    await expect(matrix).toContainText(name)
  const numbers = await page.locator('.business-section-heading .section-kicker').allTextContents()
  const normalize = (value: string) =>
    value.replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
  expect(numbers.map((text) => Number(normalize(text.split('·')[0] || '').trim()))).toEqual(
    Array.from({ length: 17 }, (_, i) => i + 1),
  )
  const directions = await page
    .locator('main table')
    .evaluateAll((tables) => tables.map((table) => getComputedStyle(table).direction))
  expect(directions.every((direction) => direction === 'rtl')).toBeTruthy()
  await matrix.scrollIntoViewIfNeeded()
  const headers = matrix.locator('thead th')
  const first = await headers.nth(0).boundingBox()
  const second = await headers.nth(1).boundingBox()
  expect(first!.x).toBeGreaterThan(second!.x)
})

test('buyer signup from seller link keeps a buyer session after reload', async ({ page }) => {
  await page.goto('/auth?mode=signup&redirect=/seller')
  await page.getByLabel('نام نمایشی', { exact: true }).fill('خریدار آزمون بازخورد')
  await page.getByLabel('نام کاربری').fill(`buyer_feedback_${Date.now()}`)
  await page.getByLabel('رمز عبور').fill(`QA-${crypto.randomUUID()}!`)
  await page.getByLabel('می‌خواهم…').selectOption('buyer')
  await page.getByRole('button', { name: 'ساخت حساب', exact: true }).click()
  await expect(page).toHaveURL(new URL('/account', page.url()).href)
  await page.reload()
  await expect(page.getByRole('button', { name: 'حساب کاربری', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'خریدهای من', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'ساخت حساب', exact: true })).toHaveCount(0)
})
