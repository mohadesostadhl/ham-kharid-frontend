# Hamkharid web

## مشخصات تحویل — این قسمت را دانشجو تکمیل کند

- نام و نام خانوادگی: **تکمیل شود**
- شماره دانشجویی: **تکمیل شود**
- زمان نوبت ارائه و منطقه زمانی: **تکمیل شود**
- آخرین زمان مجاز تغییر کد: چهار ساعت قبل از نوبت بالا.
- عنوان: هم‌خرید؛ بازارگاه B2C جشنواره‌های محدود با خرید تعداد کم و قیمت عمده.
- سایت: https://ham-kharid-frontend.vercel.app/
- پرونده: https://ham-kharid-frontend.vercel.app/business
- وضعیت چهار فاز: https://ham-kharid-frontend.vercel.app/delivery
- مخزن: https://github.com/mohadesostadhl/ham-kharid-frontend
- Backend: https://github.com/mohadesostadhl/ham-kharid-backend
- حساب فروشندهٔ نمونه آنلاین: `catalog_demo` / `Hamkharid-Sample-2026!`.
  خریدار آزمایشی را از `/auth?mode=signup` بسازید؛ شارژ فقط نمایشی است.
  ورود همان فروشنده به https://ham-kharid-backend.vercel.app/admin/ ممکن است؛
  دسترسی او به داده‌های خودش محدود است. حساب superuser متعلق به مالک پروژه است.
- راهنمای مسیرهای آزمون: [CHECKOUT_GUIDE.md](CHECKOUT_GUIDE.md).

Persian RTL marketplace, built with Nuxt, Vue Composition API, and TypeScript.
Independent local Git repository. Backend: sibling `../backend`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://127.0.0.1:3000. `/api/**` is proxied server-side to Django on port 8000.
Set `API_UPSTREAM` before building to change the backend origin. This app uses
client-side rendering with Nuxt's Node server for same-origin API forwarding.

```powershell
npm.cmd run lint
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

With both servers running and the fictional dataset seeded, execute
`npm.cmd run test:e2e`. The ten integration tests use installed Microsoft Edge,
cover seller/buyer/order flows and mobile accessibility, and generate an HTML report
at `playwright-report/index.html`. They create uniquely named fictional records.

The `/profile` page shows user details and, for buyers, a fake wallet top-up form
and transaction history. `/account` focuses on reservations and orders. The app bar
profile icon opens account details, a fresh wallet balance, profile/purchases links
and logout; it closes on outside interaction, Escape, or navigation. New
accounts start at zero; charge the wallet before reserving. Cancellation and failed
campaigns return the paid amount; successful campaigns create orders without another
debit. Start the backend deadline worker to finalize expired campaigns. All money
is fictional; no banking or card details are used.

The backend repository contains the shared `docs/` directory, including the setup,
API, design system, and testing guides. GitHub pushes deploy automatically to Vercel.

# Final delivery

The B2C marketplace and business dossier are at `/` and `/business`.
Trust, privacy and cancellation policies are at `/policies`.
For all four phases, role accounts, admin setup and the eight-minute defense path,
read `../backend/docs/FINAL_DELIVERY.md`. AI assistance is disclosed in
`AI_DISCLOSURE.md`.

Development API proxy defaults to `http://127.0.0.1:8000`; run Django and Nuxt
using `127.0.0.1` consistently. Production should set `API_UPSTREAM` to the
backend origin and retain `NUXT_PUBLIC_API_BASE_URL=/api` to avoid third-party
session-cookie restrictions. Keep CORS/CSRF trusted origins configured on Django.

Local buyer: `buyer_demo`, seller: `seller_demo`; initial development password:
`Demo-Only-2026!` (or the configured seed password). Admin: create your own account
with Django `createsuperuser`; use the backend `/admin/` URL.
