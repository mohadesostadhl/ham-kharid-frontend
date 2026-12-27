import { test, expect } from '@playwright/test'

test('populate an explicitly fictional, repeatable demonstration catalog', async ({
  playwright,
}) => {
  test.skip(process.env.SEED_SAMPLE_CATALOG !== '1', 'Run explicitly to create sample catalog data')
  const api = `${process.env.E2E_BACKEND_URL || 'http://127.0.0.1:8000'}/api`
  const client = await playwright.request.newContext()
  const session = await (await client.get(`${api}/auth/session/`)).json()
  const account = { username: 'catalog_demo', password: 'Hamkharid-Sample-2026!' }
  let response = await client.post(`${api}/auth/signup/`, {
    headers: { 'X-CSRFToken': session.csrf_token, Referer: `${api}/` },
    data: { ...account, role: 'seller', display_name: 'فروشگاه نمونه هم‌خرید' },
  })
  if (response.status() === 400)
    response = await client.post(`${api}/auth/login/`, {
      headers: { 'X-CSRFToken': session.csrf_token, Referer: `${api}/` },
      data: account,
    })
  expect(response.ok()).toBeTruthy()
  const auth = await response.json()
  expect(auth.user.role).toBe('seller')
  const headers = { 'X-CSRFToken': auth.csrf_token, Referer: `${api}/` }
  const categories = await (await client.get(`${api}/categories/`)).json()
  let category = categories.find((item: { slug: string }) => item.slug === 'catalog-demo')
  if (!category)
    category = await (
      await client.post(`${api}/categories/`, {
        headers,
        data: { name: 'کاتالوگ نمونه — خرید آزمایشی', slug: 'catalog-demo' },
      })
    ).json()
  const specs = [
    { name: 'قهوه ترکیبی ۲۵۰ گرمی', retail: 420000, price: 350000, visual: 'coffee', capacity: 40 },
    {
      name: 'چای سیاه ایرانی ۵۰۰ گرمی',
      retail: 320000,
      price: 265000,
      visual: 'tea',
      capacity: 60,
    },
    { name: 'عسل ۵۰۰ گرمی', retail: 480000, price: 395000, visual: 'honey', capacity: 30 },
    {
      name: 'روغن زیتون ۵۰۰ میلی‌لیتری',
      retail: 390000,
      price: 325000,
      visual: 'olive',
      capacity: 35,
    },
    { name: 'ماگ سرامیکی ساده', retail: 280000, price: 225000, visual: 'ceramic', capacity: 25 },
  ]
  const products = await (await client.get(`${api}/products/`)).json()
  const campaigns = (await (await client.get(`${api}/campaigns/?mine=1`)).json()).results
  for (const spec of specs) {
    const name = `${spec.name} — نمونه آزمایشی`
    let product = products.find((item: { name: string }) => item.name === name)
    if (!product) {
      const created = await client.post(`${api}/products/`, {
        headers,
        data: {
          name,
          description:
            'کاتالوگ نمایشی برای تمرین خرید. قیمت و موجودی پیشنهادی و ساختگی هستند؛ برند، اصالت و موجودی واقعی تأیید نشده است. سفارش این کالا ارسال فیزیکی ندارد و فقط از اعتبار نمایشی استفاده می‌کند.',
          category: category.id,
          retail_price: spec.retail,
          unit: 'بسته',
          visual: spec.visual,
        },
      })
      expect(created.status()).toBe(201)
      product = await created.json()
    }
    const title = `جشنواره نمونه: ${spec.name}`
    if (campaigns.some((item: { title: string }) => item.title === title)) continue
    const created = await client.post(`${api}/campaigns/`, {
      headers,
      data: {
        title,
        product_id: product.id,
        group_price: spec.price,
        min_quantity: 1,
        capacity: spec.capacity,
        buyer_limit: 3,
        deadline: new Date(Date.now() + 30 * 86400000).toISOString(),
      },
    })
    expect(created.status()).toBe(201)
    const festival = await created.json()
    expect(
      (await client.post(`${api}/campaigns/${festival.id}/publish/`, { headers })).status(),
    ).toBe(200)
  }
  await client.dispose()
})
