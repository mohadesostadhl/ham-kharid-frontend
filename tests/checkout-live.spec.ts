import { test, expect } from '@playwright/test'

test.use({ launchOptions: { args: ['--disable-http2'] } })
test.setTimeout(180000)

test('live buyer wallet, festival purchase, final order and seller shipment', async ({
  browser,
}) => {
  const suffix = Date.now()
  const api = `${process.env.E2E_BACKEND_URL || 'http://127.0.0.1:8000'}/api`
  const options = { baseURL: process.env.E2E_BASE_URL || 'http://127.0.0.1:3000' }
  const sellerContext = await browser.newContext(options)
  const buyerContext = await browser.newContext(options)
  const seller = await sellerContext.newPage()
  const buyer = await buyerContext.newPage()
  async function signup(page: typeof buyer, role: string) {
    await page.goto('/auth?mode=signup')
    await page
      .getByLabel('نام نمایشی', { exact: true })
      .fill(role === 'seller' ? 'فروشنده آزمایشی مسیر خرید' : 'خریدار آزمایشی')
    await page.getByLabel('نام کاربری').fill(`${role}_checkout_${suffix}`)
    await page.getByLabel('رمز عبور').fill(`QA-${crypto.randomUUID()}!`)
    await page.getByLabel('می‌خواهم…').selectOption(role)
    await page.getByRole('button', { name: 'ساخت حساب', exact: true }).click()
    await expect(page).toHaveURL(
      new URL(role === 'seller' ? '/seller' : '/account', page.url()).href,
    )
  }
  await signup(seller, 'seller')
  const auth = await (await seller.request.get(`${api}/auth/session/`)).json()
  const headers = { 'X-CSRFToken': auth.csrf_token, Referer: `${api}/` }
  const categories = await (await seller.request.get(`${api}/categories/`)).json()
  let category = categories[0]
  if (!category) {
    category = await (
      await seller.request.post(`${api}/categories/`, {
        headers,
        data: { name: 'کالاهای نمونه', slug: 'sample-goods' },
      })
    ).json()
  }
  const created = await seller.request.post(`${api}/products/`, {
    headers,
    data: {
      name: `قهوه آزمایشی مسیر خرید ${suffix}`,
      description: 'کالای آزمایشی؛ فروش و ارسال واقعی ندارد.',
      category: category.id,
      retail_price: 100000,
      unit: 'بسته',
      visual: 'coffee',
    },
  })
  expect(created.status()).toBe(201)
  const product = await created.json()
  const festivalResponse = await seller.request.post(`${api}/campaigns/`, {
    headers,
    data: {
      product_id: product.id,
      title: `آزمون کامل خرید ${suffix}`,
      group_price: 70000,
      min_quantity: 1,
      capacity: 5,
      buyer_limit: 2,
      deadline: new Date(Date.now() + 65000).toISOString(),
    },
  })
  expect(festivalResponse.status()).toBe(201)
  const festival = await festivalResponse.json()
  expect(
    (await seller.request.post(`${api}/campaigns/${festival.id}/publish/`, { headers })).status(),
  ).toBe(200)
  await signup(buyer, 'buyer')
  await buyer.goto('/profile#wallet')
  await buyer.getByLabel('مبلغ شارژ (تومان)').fill('100000')
  await buyer.getByRole('button', { name: 'شارژ نمایشی کیف پول', exact: true }).click()
  await expect(
    buyer.getByRole('status').filter({ hasText: 'کیف پول با موفقیت شارژ شد' }),
  ).toBeVisible()
  await buyer.goto(`/campaigns/${festival.id}`)
  await buyer.getByRole('button', { name: 'مشاهده پیش‌فاکتور' }).click()
  await expect(buyer.locator('.pre-invoice')).toContainText('۷۰٬۰۰۰')
  await buyer.getByRole('button', { name: /^رزرو با/ }).click()
  await expect(buyer.getByRole('status').filter({ hasText: 'رزرو شما ثبت شد' })).toBeVisible()
  expect((await (await buyer.request.get(`${api}/wallet/`)).json()).balance).toBe(30000)
  await expect
    .poll(
      async () =>
        (
          await seller.request.post(`${api}/campaigns/${festival.id}/finalize/`, { headers })
        ).status(),
      { timeout: 90000, intervals: [5000] },
    )
    .toBe(200)
  await seller.goto('/seller')
  await seller.getByRole('button', { name: 'سفارش‌ها', exact: true }).click()
  const order = seller.locator('.account-order').filter({ hasText: festival.title })
  await order.getByRole('button', { name: 'ثبت ارسال', exact: true }).click()
  await expect(order.getByText('ارسال‌شده', { exact: true })).toBeVisible()
  await buyer.goto('/account')
  await buyer.getByRole('button', { name: 'سفارش‌های من', exact: true }).click()
  await expect(buyer.locator('.account-order').filter({ hasText: festival.title })).toContainText(
    'ارسال‌شده',
  )
  await buyer.reload()
  await expect(buyer.locator('.account-order').filter({ hasText: festival.title })).toContainText(
    'ارسال‌شده',
  )
  await sellerContext.close()
  await buyerContext.close()
})
