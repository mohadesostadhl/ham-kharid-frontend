import { test, expect } from '@playwright/test'

test.use({ launchOptions: { args: ['--disable-http2'] } })

test('seller creates category, product and festival, then enters scoped Django admin', async ({
  page,
  context,
}) => {
  const suffix = Date.now()
  const username = `sellerqa_${suffix}`
  const password = `QA-${crypto.randomUUID()}!`
  await page.goto('/auth?mode=signup&redirect=/seller')
  await page.getByLabel('نام نمایشی', { exact: true }).fill('فروشنده آزمون')
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز عبور').fill(password)
  await page.getByLabel('می‌خواهم…').selectOption('seller')
  await page.getByRole('button', { name: 'ساخت حساب', exact: true }).click()
  await expect(page).toHaveURL(new URL('/seller', page.url()).href)
  await page.getByRole('button', { name: 'محصول جدید', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'افزودن محصول', exact: true })).toBeVisible()
  const details = page.locator('details').filter({ hasText: 'افزودن دسته‌بندی جدید' })
  if ((await details.getAttribute('open')) === null) {
    await details.locator('summary').click()
  }
  await page.getByLabel('نام دسته‌بندی', { exact: true }).fill(`دسته آزمون ${suffix}`)
  await page.getByLabel('شناسه انگلیسی دسته‌بندی').fill(`sellerqa-${suffix}`)
  await page.getByRole('button', { name: 'ثبت دسته‌بندی', exact: true }).click()
  await expect(page.getByRole('option', { name: `دسته آزمون ${suffix}` })).toHaveCount(1)
  await page.getByLabel('نام محصول', { exact: true }).fill(`محصول آزمون ${suffix}`)
  await page.getByLabel('قیمت تکی (تومان)', { exact: true }).fill('100000')
  await page.getByLabel('دربارهٔ محصول', { exact: true }).fill('محصول ساختگی آزمون عملکرد فروشنده')
  await page.getByRole('button', { name: 'ذخیرهٔ محصول', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'محصول جدید ذخیره شد' })).toBeVisible()
  await page.getByRole('button', { name: 'جشنوارهٔ جدید', exact: true }).click()
  await page.getByLabel('عنوان جشنواره', { exact: true }).fill(`جشنواره آزمون ${suffix}`)
  await page
    .getByRole('combobox', { name: 'محصول', exact: true })
    .selectOption({ label: `محصول آزمون ${suffix}` })
  await page.getByLabel('قیمت جشنواره (تومان)').fill('70000')
  await page.getByLabel('حداقل عرضه', { exact: true }).fill('1')
  await page.getByLabel('ظرفیت کل', { exact: true }).fill('20')
  await page.getByLabel('سقف هر خریدار', { exact: true }).fill('2')
  const date = new Date(Date.now() + 86400000)
  const local = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}T12:00`
  await page.getByLabel('پایان مهلت (زمان محلی دستگاه)').fill(local)
  await page.getByRole('button', { name: 'ذخیرهٔ پیش‌نویس', exact: true }).click()
  await expect(
    page.getByRole('status').filter({ hasText: 'پیش‌نویس جشنواره ذخیره شد' }),
  ).toBeVisible()
  // Keep the QA festival in draft so test data does not enter the public catalog.
  const admin = await context.newPage()
  await admin.goto(`${process.env.E2E_BACKEND_URL || 'http://127.0.0.1:8000'}/admin/login/`)
  if (new URL(admin.url()).pathname.includes('/login/')) {
    await admin.locator('#id_username').fill(username)
    await admin.locator('#id_password').fill(password)
    await admin.locator('input[type=submit]').click()
  }
  await expect(admin).toHaveURL(/\/admin\/$/)
  await admin.goto(
    `${process.env.E2E_BACKEND_URL || 'http://127.0.0.1:8000'}/admin/market/product/`,
  )
  await expect(admin.locator('#result_list')).toContainText(`محصول آزمون ${suffix}`)
  await expect(admin.locator('#result_list tbody tr')).toHaveCount(1)
})
