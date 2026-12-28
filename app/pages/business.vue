<script setup lang="ts">
import { ref } from 'vue'
import { useBusinessMotion } from '~/composables/useBusinessMotion'
const businessRoot = ref<HTMLElement | null>(null)
const { progress, activeSection } = useBusinessMotion(businessRoot)
const toc = [
  { id: 'idea', label: 'ایده' },
  { id: 'friction', label: 'اصطکاک مسئله' },
  { id: 'value', label: 'ارزش پیشنهادی' },
  { id: 'intermediary', label: 'واسطه‌گری ارزش‌آفرین' },
  { id: 'maturity', label: 'بلوغ ایده' },
  { id: 'radar', label: 'رادار ۸ پرسش' },
  { id: 'boundaries', label: 'مرز فرایندها' },
  { id: 'canvas', label: 'بوم کسب‌وکار' },
  { id: 'revenue', label: 'جریان درآمد' },
  { id: 'market', label: 'بازار و مشتری' },
  { id: 'validation', label: 'اعتبارسنجی' },
  { id: 'competition', label: 'رقبا' },
  { id: 'marketing', label: 'بازاریابی' },
  { id: 'economics', label: 'درآمد و هزینه' },
  { id: 'value-chain', label: 'زنجیره ارزش' },
  { id: 'demo', label: 'دموی محصول' },
  { id: 'roadmap', label: 'نقشه راه' },
  { id: 'delivery', label: 'رشد و تجربهٔ خرید' },
]

const selectedBmc = ref(0)
const valueAnalysis = [
  ['مخاطب هدف', 'مصرف‌کنندگان نهایی که کالاهای باکیفیت را با قیمت عمده و تعداد کمتر می‌خواهند.'],
  [
    'مسئله',
    'قیمت خرده‌فروشی بالاست، تخفیف‌ها شفاف نیستند و فرصت خرید محدود محصولات محبوب به‌سرعت از دست می‌رود.',
  ],
  [
    'منفعت کاربردی',
    'کاربر کالا را با قیمت جشنواره، ظرفیت و مهلت شفاف و بدون الزام به خرید تعداد بالا تهیه می‌کند.',
  ],
  [
    'مزیت متمایز',
    'برندها کالا را با تعداد محدود و قیمت عمده عرضه می‌کنند و مصرف‌کننده مستقیماً در جشنواره خرید می‌کند.',
  ],
]
const intermediaryFunctions = [
  [
    'کاهش تعداد تعاملات',
    'به‌جای تماس جداگانهٔ هر مشتری با هر برند، جشنواره، قیمت و ظرفیت در یک مسیر متمرکز نمایش داده می‌شود.',
    'ارزش‌آفرین',
  ],
  [
    'مقیاس‌پذیری',
    'الگوی جشنواره و ظرفیت محدود برای برندها و دسته‌های مختلف کالا تکرارپذیر است.',
    'ارزش‌آفرین',
  ],
  [
    'تخصص',
    'قیمت عادی، قیمت جشنواره، مهلت و ظرفیت در قالبی قابل مقایسه نمایش داده می‌شود.',
    'ارزش‌آفرین',
  ],
  [
    'کاهش ریسک',
    'موجودی محدود، شرایط روشن، سابقهٔ سفارش و بازگشت اعتبار نمایشی تصمیم خرید را کم‌ریسک‌تر می‌کند.',
    'ارزش‌آفرین',
  ],
]
const revenueStreams = [
  [
    'کارمزد موفقیت فروش',
    'درصدی از فروش نهایی پس از بسته‌شدن جشنواره',
    'هم‌راستا با ارزش ایجادشده و کم‌ریسک برای ورود مشتری',
  ],
  [
    'اشتراک برند',
    'امکانات تحلیلی و ساخت جشنواره‌های بیشتر برای برندهای حرفه‌ای',
    'پس از شکل‌گیری فروش تکرارشونده',
  ],
  ['خدمات ویژه', 'گزارش فروش، اولویت نمایش یا خدمات تبلیغاتی', 'در آینده و جدا از قیمت کالا'],
]
const competitors = [
  [
    'Alibaba.com — مرجع عمده‌فروشی B2B',
    'جست‌وجوی محصول و تولیدکننده و خدمات تأمین بین‌المللی',
    'برای خرید کم‌تعداد مصرف‌کننده، باید شرایط هر تأمین‌کننده و حمل بررسی شود؛ رقیب مستقیم داخلی نیست',
    'تمرکز هم‌خرید بر جشنوارهٔ B2C و خرید تعداد کم در بازار هدف داخلی',
  ],
  [
    'دیجی‌کالا',
    'جست‌وجو، دسته‌بندی متنوع کالا و پیشنهادهای خرید',
    'کاربر باید قیمت و شرایط کالای انتخابی را مقایسه کند؛ ارزان‌تر بودن هم‌خرید اثبات نشده است',
    'تمرکز نسخهٔ پیشنهادی بر ظرفیت و مهلت جشنواره در یک مسیر ساده',
  ],
  [
    'باسلام',
    'بازار غرفه‌ها، ارتباط مستقیم، تخفیف، پرداخت امن و بازگشت وجه اعلام‌شده در سایت',
    'مقایسهٔ نهایی به کالا و غرفه بستگی دارد؛ نبود خرید عمده یا تخفیف به این رقیب نسبت داده نمی‌شود',
    'آزمون یک مدل متمرکز جشنواره‌ای؛ برتری عملکرد یا قیمت هنوز نیازمند شواهد است',
  ],
  [
    'هم‌خرید',
    'تجمیع جشنواره و قیمت شفاف',
    'نیازمند ایجاد اعتماد و تجربهٔ خرید',
    'قیمت عمده برای خرید مصرف‌کننده',
  ],
]

const radarQuestions = [
  [
    '۱. تقاضای کنونی بازار چیست؟',
    'فرض ما این است که مصرف‌کننده برای تعداد کم به قیمت جشنواره علاقه دارد؛ وجود تقاضای بالفعل هنوز اندازه‌گیری نشده است.',
    'آزمون بعدی: مصاحبه با خریداران و ثبت رفتار خرید در یک پایلوت محدود.',
  ],
  [
    '۲. نیاز واقعی است یا فرض طراح؟',
    'اثر قیمت بر بودجه قابل توضیح است، اما ترجیح این پلتفرم به جایگزین‌ها صرفاً فرض طراحی است.',
    'شاهد موجود فقط عملکرد محصول است؛ دادهٔ ساختگی یا آزمون نرم‌افزار، تأیید نیاز بازار نیست.',
  ],
  [
    '۳. طبقهٔ ایده کدام است؟',
    'ترکیبی: بازارگاه B2C، عرضهٔ محدود و جشنوارهٔ زمان‌دار در یک مسیر خرید کنار هم قرار گرفته‌اند.',
    'نوآوری بنیادین ادعا نمی‌شود؛ قابلیت‌ها در کد و مسیرهای محصول قابل مشاهده‌اند.',
  ],
  [
    '۴. مرز رشد و مقیاس کجاست؟',
    'تعداد برندها، موجودی قابل اتکا و توان تحویل سقف عملیاتی رشد را محدود می‌کنند؛ فنی نیز اتصال دیتابیس و رقابت برای موجودی گلوگاه‌اند.',
    'کنترل هم‌زمانی آزموده شده، اما تست بار بزرگ و برآورد اندازهٔ بازار نداریم.',
  ],
  [
    '۵. پرداخت در برابر چه ارزشی است؟',
    'مشتری برای کالا و صرفه‌جویی وقت و فروشنده احتمالاً برای فروش نهایی و دسترسی به مشتری کارمزد می‌پردازند.',
    'تمایل به پرداخت اثبات نشده؛ پرداخت بانکی و وصول کارمزد واقعی خارج از نسخهٔ نمایشی است.',
  ],
  [
    '۶. دریافت بازخورد میدانی چگونه ممکن است؟',
    'می‌توان با چند مصرف‌کننده و برند، مشاهدهٔ مسیر خرید و مصاحبهٔ نیمه‌ساختاریافته انجام داد و علت انصراف را ثبت کرد.',
    'اجرای سایت و آزمون آنلاین انجام شده؛ مصاحبهٔ میدانی ثبت‌شده هنوز نداریم.',
  ],
  [
    '۷. واکنش به مانع عملیاتی چیست؟',
    'برای ظرفیت ناکافی رزرو رد می‌شود، برای انصراف مجاز اعتبار برمی‌گردد و در اختلال داده خطا و تلاش دوباره نمایش داده می‌شود.',
    'تأخیر واقعی ارسال نیازمند پشتیبانی و قرارداد برند است؛ این فرایند فیزیکی هنوز شبیه‌سازی نشده است.',
  ],
  [
    '۸. جایگزین‌های امروز مخاطب چیست؟',
    'فروشگاه حضوری، فروشگاه آنلاین عمومی و صفحات اجتماعی برندها؛ مقایسهٔ کیفی در ماتریس رقبا آمده است.',
    'بدون دادهٔ میدانی نمی‌توان برتری قطعی یا ارزان‌تر بودن همیشگی را نتیجه گرفت.',
  ],
]

const validationEvidence = [
  [
    'شاهد موجود',
    'MVP و دادهٔ ساختگی',
    'نمایش فنی جریان جست‌وجو، خرید، لغو و نتیجهٔ جشنواره',
    'نیازمند آزمون با کاربر واقعی',
  ],
  [
    'فرضیهٔ بازار',
    'مصرف‌کننده قیمت عمده را برای خرید تعداد کم جذاب می‌داند',
    'پرسونا و منطق مسئله',
    'مصاحبهٔ نیمه‌ساختاریافته با خریداران',
  ],
  [
    'فرضیهٔ ارزش',
    'محدودیت ظرفیت و مهلت، تصمیم خرید را سریع‌تر می‌کند',
    'نمایش پیشرفت جشنواره در محصول',
    'اندازه‌گیری نرخ کلیک و خرید',
  ],
  [
    'فرضیهٔ عملیاتی',
    'برند با جشنوارهٔ محدود می‌تواند فروش بیشتری ایجاد کند',
    'مدل مفهومی جشنواره و ظرفیت',
    'اجرای پایلوت یک دسته کالا',
  ],
]

const processBoundaries = [
  ['آنلاین', 'ثبت‌نام، ورود و انتخاب نقش', 'پلتفرم'],
  ['آنلاین', 'جست‌وجو، مشاهدهٔ قیمت و ظرفیت محدود', 'پلتفرم'],
  ['آنلاین', 'رزرو، کیف پول نمایشی و پیگیری وضعیت', 'پلتفرم'],
  ['آفلاین', 'تولید، بسته‌بندی و آماده‌سازی کالا', 'برند / فروشنده'],
  ['آفلاین', 'حمل و تحویل کالا به مصرف‌کننده', 'برند / عملیات'],
]

const maturity = [
  { label: 'شکل‌گیری ایده', status: 'انجام شده', icon: 'sparkles' as const },
  { label: 'شناخت مسئله و نیاز بازار', status: 'فرضیه؛ نیازمند مصاحبه', icon: 'search' as const },
  { label: 'بررسی راه‌حل پیشنهادی', status: 'در حال تکمیل', icon: 'check' as const },
  { label: 'امکان‌سنجی اولیه', status: 'نیازمند آزمون', icon: 'shield' as const },
  { label: 'نمونه اولیه محصول (MVP)', status: 'نسخه نمایشی', icon: 'package' as const },
  { label: 'نسخه عملیاتی', status: 'گام بعدی', icon: 'arrow' as const },
]

const canvas = [
  ['بخش‌های مشتریان', 'مصرف‌کنندگان نهایی علاقه‌مند به قیمت عمده، تخفیف محدود و خرید آنلاین'],
  ['ارزش پیشنهادی', 'خرید تعداد کم با قیمت عمده، ظرفیت و مهلت شفاف از برندهای منتخب'],
  ['کانال‌های ارتباطی', 'وب‌سایت، شبکه‌های اجتماعی، کمپین‌های برند و اعلان جشنواره'],
  ['ارتباط با مشتریان', 'راهنمایی شفاف، پیگیری سفارش، اعلان وضعیت و پشتیبانی انسانی'],
  ['جریان‌های درآمدی', 'کارمزد موفقیت فروش، اشتراک برند و خدمات تبلیغاتی آینده'],
  ['منابع کلیدی', 'پلتفرم، شبکه برندها، داده فروش و تیم عملیات مشتری'],
  ['فعالیت‌های کلیدی', 'ساخت جشنواره، مدیریت ظرفیت، نمایش محصول، پردازش خرید و پشتیبانی'],
  ['شرکای کلیدی', 'برندها، تولیدکنندگان، شرکت‌های حمل‌ونقل و درگاه‌های پرداخت آینده'],
  ['ساختار هزینه‌ها', 'توسعه و زیرساخت، بازاریابی، پشتیبانی، پرداخت و هماهنگی ارسال'],
]

const personas = [
  {
    type: 'پرسونا ۰۱',
    name: 'مریم، خریدار آگاه',
    text: 'برای خانه کالاهای باکیفیت می‌خرد؛ تخفیف‌های واقعی و ظرفیت جشنواره برایش مهم است و نمی‌خواهد تعداد زیادی کالا سفارش دهد.',
    needs: ['قیمت عمده برای تعداد کم', 'اطمینان از اصالت کالا', 'تحویل قابل پیش‌بینی'],
    icon: 'bag' as const,
  },
  {
    type: 'پرسونا ۰۲',
    name: 'امیر، مشتری جشنواره‌ای',
    text: 'محصولات برندهای کوچک را دنبال می‌کند و می‌خواهد قبل از پایان موجودی، خریدی ساده و مطمئن انجام دهد.',
    needs: ['ظرفیت و مهلت روشن', 'مقایسهٔ قیمت', 'پرداخت و پیگیری آسان'],
    icon: 'users' as const,
  },
]

const roadmap = [
  ['۰۱', 'تکمیل نسخه اولیه', 'تثبیت جریان ثبت‌نام، جشنواره، خرید و تسویه در پلتفرم.'],
  [
    '۰۲',
    'جذب تأمین‌کنندگان و کاربران اولیه',
    'گفت‌وگو با چند برند و مصرف‌کننده برای شناخت بهتر رفتار واقعی.',
  ],
  [
    '۰۳',
    'اجرای آزمایشی جشنواره‌های محدود',
    'آزمون محدود یک یا چند دسته کالا و اندازه‌گیری خرید و تحویل.',
  ],
  [
    '۰۴',
    'بهبود پرداخت و ارسال',
    'کاهش اصطکاک پرداخت، تسویه و هماهنگی ارسال پس از یادگیری از جشنوارهٔ آزمایشی.',
  ],
  [
    '۰۵',
    'گسترش کالا و کاربران',
    'افزودن دسته‌های مناسب و توسعه شبکهٔ برندها و مشتریان بر اساس فروش معتبر.',
  ],
  [
    '۰۶',
    'توسعه خدمات و بازارهای جدید',
    'ارائه خدمات ارزش‌افزوده و بررسی ورود مرحله‌ای به شهرها یا بازارهای دیگر.',
  ],
]
</script>

<template>
  <div ref="businessRoot" class="business-page container">
    <BusinessAtmosphere />
    <div class="business-reading-track" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
    <section class="business-hero">
      <div class="business-hero-copy">
        <div class="eyebrow"><AppIcon name="sparkles" :size="16" /> روایت بازارگاه B2C هم‌خرید</div>
        <h1>وقتی برندها جشنواره می‌سازند، <em>قیمت عمده برای همه در دسترس می‌شود.</em></h1>
        <p>
          هم‌خرید یک بازارگاه B2C برای جشنواره‌های محدود است؛ برندها کالا را با قیمت عمده عرضه
          می‌کنند و مصرف‌کنندگان می‌توانند با تعداد کمتر خرید کنند.
        </p>
        <div class="button-row">
          <a class="button secondary" href="#growth-lab">آزمایشگاه رشد</a>
          <a class="button" href="#idea">شروع مطالعه <AppIcon name="arrow" :size="18" /></a>
          <NuxtLink class="button secondary" to="/">مشاهده دموی واقعی</NuxtLink>
        </div>
        <div class="business-hero-note">
          <AppIcon name="shield" :size="16" /> وضعیت ایده: نمونهٔ نمایشی دانشگاهی؛ بدون ادعای فروش
          واقعی
        </div>
      </div>
      <div class="business-hero-visual" aria-label="نمایش مفهومی تجمیع سفارش‌ها">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="business-hub">
          <AppIcon name="users" :size="35" /><strong>یک جشنواره، مشتریان بیشتر</strong
          ><span>قیمت عمده و ظرفیت محدود</span>
        </div>
        <div class="business-node node-one"><AppIcon name="bag" :size="17" /> مشتری نهایی</div>
        <div class="business-node node-two"><AppIcon name="package" :size="17" /> قیمت جشنواره</div>
        <div class="business-node node-three"><AppIcon name="truck" :size="17" /> ارسال کالا</div>
      </div>
    </section>

    <nav class="business-toc" aria-label="فهرست پروندهٔ تحلیل B2C">
      <a
        v-for="item in toc"
        :key="item.id"
        :href="`#${item.id}`"
        :aria-current="activeSection === item.id ? 'location' : undefined"
        >{{ item.label }}</a
      >
    </nav>

    <section id="idea" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۱ · مسئله و راه‌حل</div>
          <h2>ایدهٔ بازارگاه B2C</h2>
        </div>
        <p>هم‌خرید، جشنوارهٔ محدود برندها را به تجربهٔ خرید عمده برای مصرف‌کننده تبدیل می‌کند.</p>
      </div>
      <div class="idea-grid">
        <article class="business-card idea-main">
          <span class="card-icon"><AppIcon name="users" /></span>
          <h3>مسئله چیست؟</h3>
          <p>
            مصرف‌کننده معمولاً قیمت عمده را فقط در صورت خرید تعداد بالا می‌بیند؛ در نتیجه برای خرید
            یک یا چند واحد، هزینهٔ بیشتری می‌پردازد و از جشنواره‌های محدود به‌موقع باخبر نمی‌شود.
          </p>
          <h3>راه‌حل پیشنهادی</h3>
          <p>
            پلتفرم، جشنواره‌های برندها را با قیمت، ظرفیت و مهلت روشن نمایش می‌دهد؛ مشتری کالا را با
            تعداد کم می‌خرد و برند فروش محدود خود را مدیریت می‌کند.
          </p>
        </article>
        <div class="idea-benefits">
          <article class="business-card">
            <span class="card-icon warm"><AppIcon name="sparkles" /></span>
            <h3>ارزش پیشنهادی</h3>
            <p>قیمت عمده برای مصرف‌کننده، بدون نیاز به خرید تعداد بالا.</p>
          </article>
          <article class="business-card">
            <span class="card-icon"><AppIcon name="truck" /></span>
            <h3>مزیت عملیاتی</h3>
            <p>دسترسی سریع به جشنواره‌های محدود و مدیریت شفاف ظرفیت فروش.</p>
          </article>
        </div>
      </div>
      <div class="example-callout">
        <div class="section-kicker">یک مثال قابل لمس</div>
        <p>
          <strong>یک برند</strong> ۱۰۰ بسته از محصولش را با قیمت جشنواره عرضه می‌کند. هر مشتری
          می‌تواند فقط یک یا چند بسته بخرد؛ با تکمیل ظرفیت یا پایان مهلت، جشنواره بسته می‌شود.
        </p>
      </div>
    </section>

    <section id="friction" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۲ · صورت‌بندی مسئله</div>
          <h2>اصطکاک وضعیت موجود</h2>
        </div>
        <p>این بخش مسئلهٔ واقعی را از ویژگی‌های محصول جدا می‌کند.</p>
      </div>
      <div class="friction-grid">
        <article class="business-card">
          <span class="card-icon warm"><AppIcon name="clock" /></span>
          <h3>اتلاف زمان</h3>
          <p>
            خریدار باید چند فروشگاه و صفحهٔ برند را برای پیدا کردن قیمت بهتر و موجودی محدود جست‌وجو
            کند.
          </p>
        </article>
        <article class="business-card">
          <span class="card-icon"><AppIcon name="wallet" /></span>
          <h3>اتلاف هزینه</h3>
          <p>
            خرید یک یا چند واحد معمولاً با قیمت خرده‌فروشی محاسبه می‌شود و تخفیف‌های واقعی
            پراکنده‌اند.
          </p>
        </article>
        <article class="business-card">
          <span class="card-icon"><AppIcon name="shield" /></span>
          <h3>کاستی راه‌حل‌های جاری</h3>
          <p>
            فروشگاه‌های عمومی همیشه ظرفیت، مهلت و شرایط جشنواره را شفاف نمایش نمی‌دهند و صفحات
            اجتماعی مسیر خرید یکپارچه ندارند.
          </p>
        </article>
      </div>
      <div class="evidence-note">
        <strong>مرز ادعا:</strong> این صورت‌بندی فعلاً فرضیهٔ قابل آزمون است؛ برای تبدیل آن به
        شواهد، مصاحبه با خریداران و اجرای جشنوارهٔ آزمایشی لازم است.
      </div>
    </section>

    <section id="value" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۳ · فرمول ارزش پیشنهادی</div>
          <h2>چه ارزشی برای چه کسی؟</h2>
        </div>
        <p>مخاطب، مسئله، منفعت عملیاتی و تمایز سامانه در یک گزارهٔ منسجم.</p>
      </div>
      <div class="value-statement">
        <strong>برای مصرف‌کنندگان نهایی</strong> که می‌خواهند کالاهای برندها را با قیمت عمده و تعداد
        کمتر بخرند، <strong>هم‌خرید</strong> بازارگاه جشنواره‌های محدود است که قیمت، ظرفیت و مهلت را
        شفاف نمایش می‌دهد؛ برخلاف فروشگاه‌های عمومی یا صفحات پراکندهٔ اجتماعی، مسیر کشف تا خرید را
        یکپارچه می‌کند.
      </div>
      <div class="value-grid">
        <article v-for="item in valueAnalysis" :key="item[0]" class="business-card">
          <span class="section-kicker">{{ item[0] }}</span>
          <p>{{ item[1] }}</p>
        </article>
      </div>
      <div class="economics-grid value-types">
        <article class="business-card">
          <h3>ارزش کاربردی: چه منفعتی می‌گیرم؟</h3>
          <p>
            مصرف‌کننده تعداد موردنیاز خود را انتخاب می‌کند، قیمت و ظرفیت و مهلت را می‌بیند و وضعیت
            خرید را پیگیری می‌کند. صرفه‌جویی زمان و کاهش ابهام منفعت عملیاتی‌اند؛ مقدار واقعی آن‌ها
            هنوز با کاربر اندازه‌گیری نشده است.
          </p>
        </article>
        <article class="business-card">
          <h3>ارزش مبادله‌ای: در برابر چه چیزی می‌پردازم؟</h3>
          <p>
            مبلغ کالا و هزینهٔ نهایی در برابر منفعت مصرفی مبادله می‌شود. در مدل پیشنهادی، فروشنده
            برای فروش موفق کارمزد می‌دهد؛ مبلغ و نرخ واقعی باید پیش از اجرا شفاف و با حاشیهٔ سود او
            سازگار باشند. در MVP فقط اعتبار نمایشی جابه‌جا می‌شود.
          </p>
        </article>
        <article class="business-card">
          <h3>ارزش خرید: منفعت خالص چقدر است؟</h3>
          <p>
            منفعت ادراک‌شدهٔ کالا و راحتی خرید، منهای قیمت، هزینهٔ ارسال، زمان انتظار و ریسک. مثال
            فرضی: قیمت عادی ۱۲۰ هزار و قیمت جشنواره ۹۵ هزار، با ۵ هزار هزینهٔ اضافی ارسال، صرفه‌جویی
            پولی ۲۰ هزار تومان دارد؛ این عدد تضمین رضایت یا تقاضای واقعی نیست.
          </p>
        </article>
      </div>
    </section>

    <section id="intermediary" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۴ · نقش واسطه</div>
          <h2>تحلیل واسطه‌گری و ارزش‌آفرینی پلتفرم</h2>
        </div>
        <p>پلتفرم زمانی ارزش می‌سازد که هزینهٔ هماهنگی و ریسک را واقعاً کاهش دهد.</p>
      </div>
      <div class="comparison-wrap">
        <table class="comparison-table intermediary-table">
          <thead>
            <tr>
              <th>کارکرد واسطه</th>
              <th>سازوکار هم‌خرید</th>
              <th>نتیجه</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in intermediaryFunctions" :key="item[0]">
              <td>{{ item[0] }}</td>
              <td>{{ item[1] }}</td>
              <td>
                <span class="process-badge online">{{ item[2] }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="anti-circumvention">
        <h3>تفاوت با دلال غیرمولد</h3>
        <p>
          اگر سامانه فقط قیمت را افزایش دهد و هماهنگی، شفافیت یا ریسک را بهتر نکند، ارزش افزودهٔ آن
          قابل دفاع نیست. هم‌خرید با کنترل ظرفیت، ثبت رزرو و سابقهٔ خرید، بخشی از هزینهٔ هماهنگی را
          هدف می‌گیرد؛ کاهش هزینهٔ واقعی باید در پایلوت سنجیده شود.
        </p>
        <h3>بازدارنده‌های دور زدن پلتفرم</h3>
        <ul>
          <li>ثبت جشنواره، قیمت، ظرفیت، مهلت و سابقهٔ خرید در سامانه.</li>
          <li>اکنون: پیش‌فاکتور، کنترل ظرفیت و پیگیری سوابق، مزیت ماندن در سامانه‌اند.</li>
          <li>
            پیشنهاد آینده: امتیازدهی برند، تضمین کیفیت و حل اختلاف؛ این امکانات هنوز عملیاتی نیستند.
          </li>
        </ul>
      </div>
    </section>

    <section id="maturity" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۵ · واقع‌بینی در اجرا</div>
          <h2>بلوغ ایده</h2>
        </div>
        <p>این صفحه یک تحلیل دانشگاهی است؛ اعتبارسنجی بازار هنوز باید با آزمون واقعی انجام شود.</p>
      </div>
      <div class="maturity-track">
        <article v-for="(item, index) in maturity" :key="item.label" class="maturity-item">
          <div class="maturity-line">
            <span>{{ index + 1 }}</span
            ><i></i>
          </div>
          <AppIcon :name="item.icon" :size="21" />
          <h3>{{ item.label }}</h3>
          <small>{{ item.status }}</small>
        </article>
      </div>
      <div class="maturity-summary">
        <strong>سطح فعلی: نمونه اولیه مفهومی / MVP نمایشی</strong
        ><span
          >گام حیاتی بعدی: مصاحبه با خریداران و اجرای یک جشنوارهٔ محدود برای سنجش تمایل به
          خرید.</span
        >
      </div>
    </section>

    <section id="radar" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۶ · ارزیابی ایدهٔ بالغ</div>
          <h2>رادار ۸ پرسش</h2>
          <a
            class="text-link"
            href="https://yazd-ec-project.vercel.app/workshops.html"
            target="_blank"
            rel="noopener"
            >منبع هشت محور: ابزار کمکی درس</a
          >
        </div>
        <p>پاسخ‌ها بین دانسته‌ها، فرضیه‌ها و آزمون بعدی تفکیک شده‌اند.</p>
      </div>
      <div class="radar-grid">
        <article v-for="(item, index) in radarQuestions" :key="item[0]" class="radar-card">
          <span class="radar-number">۰{{ index + 1 }}</span>
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
          <small>{{ item[2] }}</small>
        </article>
      </div>
    </section>

    <section id="boundaries" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۷ · دامنهٔ محصول</div>
          <h2>مرز فرایندهای آنلاین و آفلاین</h2>
        </div>
        <p>پلتفرم هماهنگ‌کنندهٔ اطلاعات و تقاضاست، نه مالک کالا یا مجری ارسال.</p>
      </div>
      <div class="comparison-wrap">
        <table class="comparison-table boundaries-table">
          <thead>
            <tr>
              <th>نوع</th>
              <th>فرایند</th>
              <th>مسئول اصلی</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in processBoundaries" :key="`${item[0]}-${item[1]}`">
              <td>
                <span class="process-badge" :class="item[0] === 'آنلاین' ? 'online' : 'offline'">{{
                  item[0]
                }}</span>
              </td>
              <td>{{ item[1] }}</td>
              <td>{{ item[2] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="canvas" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۸ · مدل بازارگاه</div>
          <h2>بوم مدل کسب‌وکار B2C</h2>
        </div>
        <p>نه قطعهٔ اصلی مدل بازارگاه B2C هم‌خرید در یک نگاه.</p>
      </div>
      <div class="bmc-interactive">
        <div class="canvas-grid">
          <article
            v-for="(item, index) in canvas"
            :key="item[0]"
            class="canvas-cell"
            :class="[`canvas-cell-${index + 1}`, { selected: selectedBmc === index }]"
            tabindex="0"
            role="button"
            :aria-pressed="selectedBmc === index"
            @click="selectedBmc = index"
            @keydown.enter="selectedBmc = index"
            @keydown.space.prevent="selectedBmc = index"
          >
            <span>۰{{ index + 1 }}</span>
            <h3>{{ item[0] }}</h3>
            <p>{{ item[1] }}</p>
          </article>
        </div>
        <aside class="bmc-detail">
          <span class="section-kicker">جزئیات جزء انتخاب‌شده</span>
          <h3>{{ canvas[selectedBmc]?.[0] || '' }}</h3>
          <p>{{ canvas[selectedBmc]?.[1] || '' }}</p>
          <small
            >این جزء با سایر عناصر بوم از طریق جشنواره، شفافیت قیمت و عملیات پشتیبانی به هم متصل
            است.</small
          >
        </aside>
      </div>
    </section>

    <section id="revenue" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۰۹ · معماری درآمد</div>
          <h2>جریان‌های درآمدی</h2>
        </div>
        <p>مدل درآمد باید با رفتار بازار هدف و زمان تحقق ارزش هماهنگ باشد.</p>
      </div>
      <div class="comparison-wrap">
        <table class="comparison-table revenue-table">
          <thead>
            <tr>
              <th>مدل</th>
              <th>روش اجرا</th>
              <th>تناسب اقتصادی</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in revenueStreams" :key="item[0]">
              <td>{{ item[0] }}</td>
              <td>{{ item[1] }}</td>
              <td>{{ item[2] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="revenue-callout">
        <strong>مدل اصلی پیشنهادی:</strong> کارمزد موفقیت فروش؛ چون هزینهٔ ثابت سنگینی به مصرف‌کننده
        تحمیل نمی‌کند و درآمد با فروش واقعی برند هم‌راستا است.
      </div>
    </section>

    <section id="market" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۰ · بازار هدف</div>
          <h2>بازار و مشتری</h2>
        </div>
        <p>تمرکز اولیه روی خریدارانی است که نیاز تکرارشونده و حجم محدود دارند.</p>
      </div>
      <div class="market-intro">
        <div class="market-stat">
          <strong>تمرکز اولیه</strong
          ><span>مصرف‌کنندگان نهایی علاقه‌مند به تخفیف و محصولات برندها</span>
        </div>
        <div class="market-stat">
          <strong>نیاز مشترک</strong><span>قیمت بهتر، حداقل سفارش منطقی و تحویل قابل پیش‌بینی</span>
        </div>
        <div class="market-stat">
          <strong>فرض قابل آزمون</strong
          ><span>ظرفیت محدود و قیمت عمده، تصمیم خرید را سریع‌تر می‌کند</span>
        </div>
      </div>
      <div class="persona-grid">
        <article v-for="persona in personas" :key="persona.name" class="persona-card">
          <div class="persona-top">
            <span class="card-icon"><AppIcon :name="persona.icon" /></span>
            <div>
              <small>{{ persona.type }}</small>
              <h3>{{ persona.name }}</h3>
            </div>
          </div>
          <p>{{ persona.text }}</p>
          <ul>
            <li v-for="need in persona.needs" :key="need">
              <AppIcon name="check" :size="15" />{{ need }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section id="validation" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۱ · اعتبارسنجی اولیه</div>
          <h2>شواهد، فرضیه‌ها و آزمون بعدی</h2>
        </div>
        <p>در این نسخه، دادهٔ ساختگی با مصاحبهٔ واقعی اشتباه گرفته نشده است.</p>
      </div>
      <div class="comparison-wrap">
        <table class="comparison-table evidence-table">
          <thead>
            <tr>
              <th>موضوع</th>
              <th>شاهد فعلی</th>
              <th>برداشت</th>
              <th>آزمون بعدی</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in validationEvidence" :key="item[0]">
              <td>{{ item[0] }}</td>
              <td>{{ item[1] }}</td>
              <td>{{ item[2] }}</td>
              <td>{{ item[3] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="competition" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۲ · جایگاه پیشنهادی</div>
          <h2>رقبا و گزینه‌های جایگزین</h2>
        </div>
        <p>این مقایسه کیفی است و ادعای رتبه‌بندی یا داده بازار ندارد.</p>
      </div>
      <div class="comparison-wrap">
        <table class="comparison-table competitor-matrix">
          <thead>
            <tr>
              <th>گزینه / رقیب</th>
              <th>نقاط قوت</th>
              <th>نقاط ضعف</th>
              <th>وجه تمایز هم‌خرید</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in competitors" :key="item[0]">
              <th>{{ item[0] }}</th>
              <td>{{ item[1] }}</td>
              <td>{{ item[2] }}</td>
              <td class="highlight">{{ item[3] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="source-note">
        بررسی کیفی در ۲۸ دسامبر ۲۰۲۶ از صفحات رسمی:
        <a href="https://www.alibaba.com/" target="_blank" rel="noopener">Alibaba.com</a>،
        <a href="https://www.digikala.com/" target="_blank" rel="noopener">دیجی‌کالا</a> و
        <a href="https://basalam.com/" target="_blank" rel="noopener">باسلام</a>. ستون محدودیت‌ها
        تحلیل تناسب با نیاز مخاطب است، نه رتبه‌بندی یا ادعای نقص قطعی رقبا.
      </p>
    </section>

    <section id="marketing" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۳ · رسیدن به مشتری</div>
          <h2>طراحی و بازاریابی</h2>
        </div>
        <p>اعتماد، شفافیت و شروع کوچک سه اصل ورود به بازار هستند.</p>
      </div>
      <div class="marketing-layout">
        <div class="marketing-list">
          <article>
            <span>۱</span>
            <div>
              <h3>جذب محلی و هدفمند</h3>
              <p>
                شروع از یک دستهٔ محصول یا جامعهٔ علاقه‌مند و استفاده از شبکه‌های اجتماعی و محتوای
                برند.
              </p>
            </div>
          </article>
          <article>
            <span>۲</span>
            <div>
              <h3>همکاری با برند</h3>
              <p>
                برند با ارائهٔ کالا، ظرفیت و قیمت جشنوارهٔ روشن، به شکل‌گیری خرید قابل اعتماد کمک
                می‌کند.
              </p>
            </div>
          </article>
          <article>
            <span>۳</span>
            <div>
              <h3>اعتمادسازی و حفظ مشتری</h3>
              <p>نمایش قیمت، ظرفیت، زمان‌بندی، وضعیت پرداخت و نتیجهٔ جشنواره بدون ابهام.</p>
            </div>
          </article>
        </div>
        <div class="journey-card">
          <div class="section-kicker">مسیر آشنایی تا سفارش</div>
          <div class="journey-step"><b>۰۱</b><span>آشنایی از شبکه اجتماعی یا معرفی</span></div>
          <div class="journey-step"><b>۰۲</b><span>مشاهده کالا و ظرفیت جشنواره</span></div>
          <div class="journey-step"><b>۰۳</b><span>ثبت تعداد موردنیاز و مشارکت</span></div>
          <div class="journey-step"><b>۰۴</b><span>دریافت نتیجه، پرداخت و پیگیری</span></div>
        </div>
      </div>
    </section>

    <section id="economics" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۴ · منطق مالی</div>
          <h2>مدل درآمدی و هزینه</h2>
        </div>
        <p>اعداد این بخش صرفاً نمونه محاسباتی‌اند و پیش‌بینی مالی نیستند.</p>
      </div>
      <div class="economics-grid">
        <article class="business-card">
          <span class="card-icon warm"><AppIcon name="sparkles" /></span>
          <h3>منابع درآمد احتمالی</h3>
          <ul class="plain-list">
            <li>کارمزد شفاف از هر فروش جشنواره‌ای</li>
            <li>اشتراک و خدمات تبلیغاتی برای برندها</li>
            <li>خدمات ویژه برای برندهای حرفه‌ای در مراحل بعدی</li>
          </ul>
        </article>
        <article class="business-card">
          <span class="card-icon"><AppIcon name="package" /></span>
          <h3>هزینه‌های احتمالی</h3>
          <ul class="plain-list">
            <li>طراحی، توسعه و نگهداری پلتفرم</li>
            <li>زیرساخت فنی، بازاریابی و پشتیبانی</li>
            <li>هماهنگی سفارش‌ها، پرداخت و ارسال</li>
          </ul>
        </article>
      </div>
      <div class="number-example">
        <div>
          <span class="section-kicker">نمونه محاسباتی</span>
          <h3>یک جشنواره برای ۱۰۰ مشتری</h3>
          <p>
            اگر برند ۱۰۰ واحد را با قیمت عادی ۱۲۰ هزار تومان عرضه کند، می‌تواند در جشنواره قیمت هر
            واحد را ۹۵ هزار تومان تعیین کند. مشتری فقط یک یا چند واحد می‌خرد و قیمت عمده دریافت
            می‌کند؛ این عدد نمونه‌ای است و پیش‌بینی مالی نیست.
          </p>
        </div>
        <strong>۲٬۵۰۰٬۰۰۰<br /><small>تومان صرفه‌جویی فرضی</small></strong>
      </div>
    </section>

    <section id="value-chain" class="business-section soft-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۵ · نقش پلتفرم</div>
          <h2>واسطه‌گری و زنجیره ارزش</h2>
        </div>
        <p>پلتفرم مالک کالا نیست؛ هماهنگ‌کننده تقاضا، اطلاعات و فرایند سفارش است.</p>
      </div>
      <div class="chain-flow">
        <div><AppIcon name="package" /><span>برند / فروشنده</span></div>
        <i>←</i>
        <div class="chain-focus"><AppIcon name="sparkles" /><span>بازارگاه جشنواره</span></div>
        <i>←</i>
        <div><AppIcon name="users" /><span>خرید مصرف‌کنندگان</span></div>
        <i>←</i>
        <div><AppIcon name="truck" /><span>ثبت، دریافت و توزیع</span></div>
      </div>
      <div class="role-grid">
        <article>
          <h3>برند / فروشنده</h3>
          <p>کالا، قیمت جشنواره، ظرفیت محدود و زمان‌بندی فروش را اعلام می‌کند.</p>
        </article>
        <article>
          <h3>پلتفرم</h3>
          <p>
            جشنواره را نمایش می‌دهد، ظرفیت و خریدها را مدیریت و ارتباط میان طرفین را ساده می‌کند.
          </p>
        </article>
        <article>
          <h3>مصرف‌کننده نهایی</h3>
          <p>
            کالا را با تعداد کمتر و قیمت عمده می‌خرد، وضعیت جشنواره و سفارش خود را پیگیری می‌کند.
          </p>
        </article>
      </div>
    </section>

    <section id="demo" class="business-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۶ · تجربه محصول</div>
          <h2>دموی محصول</h2>
        </div>
        <p>مسیر محصول از نگاه یک مصرف‌کنندهٔ نهایی.</p>
      </div>
      <div class="demo-layout">
        <div class="demo-browser">
          <div class="browser-bar">
            <span></span><span></span><span></span><small>hamkharid / campaigns</small>
          </div>
          <div class="demo-screen">
            <div class="demo-screen-title">
              <div>
                <small>جشنوارهٔ امروز</small>
                <h3>محصولات برندها را با قیمت عمده بخر</h3>
              </div>
              <span>نسخه فعلی محصول</span>
            </div>
            <div class="demo-product">
              <ProductArt visual="coffee" />
              <div>
                <small>جشنوارهٔ نمونه</small>
                <h3>قهوه تازه‌برشت</h3>
                <p>ظرفیت جشنواره در حال تکمیل است.</p>
                <div class="demo-progress"><i></i></div>
                <small>۷۵٪ تکمیل — تصویر مفهومی، نه آمار زنده</small>
              </div>
            </div>
          </div>
        </div>
        <div class="demo-steps">
          <article
            v-for="(step, index) in [
              'ثبت‌نام یا ورود مشتری',
              'انتخاب کالا و تعداد کمتر',
              'مقایسه قیمت عادی و جشنواره',
              'ثبت خرید تا پایان مهلت',
              'بسته‌شدن جشنواره و صدور سفارش',
              'دریافت کالا از برند',
            ]"
            :key="step"
          >
            <span>۰{{ index + 1 }}</span>
            <p>{{ step }}</p>
          </article>
          <NuxtLink to="/" class="button"
            >ورود به محصول <AppIcon name="arrow" :size="17"
          /></NuxtLink>
        </div>
      </div>
    </section>

    <section id="roadmap" class="business-section roadmap-section">
      <div class="business-section-heading">
        <div>
          <div class="section-kicker">۱۷ · مسیر پیش‌رو</div>
          <h2>نقشه راه توسعه</h2>
        </div>
        <p>هر مرحله باید با یادگیری مرحله قبل و شواهد واقعی بازار ادامه پیدا کند.</p>
      </div>
      <div class="roadmap">
        <article v-for="item in roadmap" :key="item[0]">
          <div class="roadmap-marker">{{ item[0] }}</div>
          <div>
            <h3>{{ item[1] }}</h3>
            <p>{{ item[2] }}</p>
          </div>
        </article>
      </div>
    </section>

    <DeliveryDossier />
    <section class="business-cta">
      <div>
        <div class="section-kicker">یک قدم برای بررسی بیشتر</div>
        <h2>حالا ایده را در محصول واقعی ببین.</h2>
        <p>جشنواره‌ها را مرور کن یا برای آشنایی با فرایند، راهنمای خرید را بخوان.</p>
      </div>
      <div class="button-row">
        <NuxtLink to="/" class="button light">کشف خریدها <AppIcon name="arrow" /></NuxtLink
        ><NuxtLink to="/how-it-works" class="button secondary">راهنمای خرید</NuxtLink>
      </div>
    </section>
  </div>
</template>
