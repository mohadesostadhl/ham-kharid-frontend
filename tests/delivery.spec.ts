import { test, expect } from '@playwright/test'

test('real festival preview, wallet debit, persistent purchase and cancellation refund', async ({
  page,
}) => {
  const suffix = Date.now()
  await page.goto('/auth')
  const session = await (await page.request.get('/api/auth/session/')).json()
  const seller = await (
    await page.request.post('/api/auth/signup/', {
      headers: { 'X-CSRFToken': session.csrf_token },
      data: {
        username: `brand_${suffix}`,
        display_name: 'برند آزمون',
        role: 'seller',
        password: 'Delivery-Test-2026!',
      },
    })
  ).json()
  const headers = { 'X-CSRFToken': seller.csrf_token }
  const categories = await (await page.request.get('/api/categories/')).json()
  const product = await (
    await page.request.post('/api/products/', {
      headers,
      data: {
        name: `محصول جشنواره ${suffix}`,
        description: 'محصول آزمایشی',
        category: categories[0].id,
        retail_price: 100000,
        unit: 'عدد',
        visual: 'coffee',
      },
    })
  ).json()
  const created = await page.request.post('/api/campaigns/', {
    headers,
    data: {
      product_id: product.id,
      title: `جشنواره آزمون ${suffix}`,
      group_price: 70000,
      min_quantity: 1,
      capacity: 10,
      buyer_limit: 2,
      deadline: new Date(Date.now() + 86400000).toISOString(),
    },
  })
  expect(created.status()).toBe(201)
  const campaign = await created.json()
  expect(
    (await page.request.post(`/api/campaigns/${campaign.id}/publish/`, { headers })).status(),
  ).toBe(200)
  await page.request.post('/api/auth/logout/', { headers })
  const fresh = await (await page.request.get('/api/auth/session/')).json()
  const buyer = await (
    await page.request.post('/api/auth/signup/', {
      headers: { 'X-CSRFToken': fresh.csrf_token },
      data: {
        username: `shopper_${suffix}`,
        display_name: 'مشتری آزمون',
        role: 'buyer',
        password: 'Delivery-Test-2026!',
      },
    })
  ).json()
  await page.request.post('/api/wallet/', {
    headers: { 'X-CSRFToken': buyer.csrf_token },
    data: { amount: 100000, reference: crypto.randomUUID() },
  })
  await page.goto(`/campaigns/${campaign.id}`)
  await page.getByRole('button', { name: 'مشاهده پیش‌فاکتور' }).click()
  await expect(page.locator('.pre-invoice')).toContainText('۷۰٬۰۰۰')
  await page.getByRole('button', { name: /^رزرو با/ }).click()
  await expect(page.getByRole('status').filter({ hasText: 'رزرو شما ثبت شد' })).toBeVisible()
  await page.reload()
  expect((await (await page.request.get('/api/wallet/')).json()).balance).toBe(30000)
  await page.goto('/account')
  await page.getByRole('button', { name: 'لغو رزرو', exact: true }).click()
  await page.getByRole('button', { name: 'بله، لغو رزرو', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'رزرو لغو شد' })).toBeVisible()
  expect((await (await page.request.get('/api/wallet/')).json()).balance).toBe(100000)
})

test('signup, session persistence, logout and login through same-origin API', async ({ page }) => {
  const username = `delivery_${Date.now()}`
  await page.goto('/auth?mode=signup')
  await page.getByLabel('نام نمایشی', { exact: true }).fill('مشتری آزمون تحویل')
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز عبور').fill('Delivery-Test-2026!')
  await page.getByRole('button', { name: 'ساخت حساب', exact: true }).click()
  await expect(page).toHaveURL(/\/account$/)
  await page.reload()
  await expect(page.getByRole('button', { name: 'حساب کاربری', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'حساب کاربری', exact: true }).click()
  await page.getByRole('button', { name: 'خروج از حساب', exact: true }).click()
  await page.goto('/auth')
  await page.getByLabel('نام کاربری').fill(username)
  await page.getByLabel('رمز عبور').fill('wrong-password')
  await page.getByRole('button', { name: 'ورود به حساب', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('نام کاربری یا رمز عبور')
  await page.getByLabel('رمز عبور').fill('Delivery-Test-2026!')
  await page.getByRole('button', { name: 'ورود به حساب', exact: true }).click()
  await expect(page).toHaveURL(/\/account$/)
  await page.goto('/business#delivery')
  await expect(page.getByRole('heading', { name: 'پروندهٔ تکمیلی فازهای ۱ تا ۴' })).toBeVisible()
  await page.goto('/policies')
  await expect(page.getByRole('heading', { name: 'حریم خصوصی', exact: true })).toBeVisible()
})
