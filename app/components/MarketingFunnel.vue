<script setup lang="ts">
import { computed, ref } from 'vue'
import { money, number } from '~/utils/format'
const audience = ref(1000)
const interest = ref(30)
const desire = ref(40)
const action = ref(20)
const budget = ref(1500000)
const margin = ref(120000)
const selected = ref(0)
const presets = [
  { label: 'شروع محتاطانه', rates: [30, 40, 20] },
  { label: 'اعتماد بیشتر', rates: [45, 55, 30] },
  { label: 'خرید آسان‌تر', rates: [40, 50, 45] },
]
function preset(index: number) {
  const rates = presets[index]?.rates
  if (!rates) return
  interest.value = rates[0] ?? 30
  desire.value = rates[1] ?? 40
  action.value = rates[2] ?? 20
}
const valid = computed(
  () =>
    Number.isInteger(audience.value) &&
    audience.value >= 0 &&
    audience.value <= 1000000 &&
    [interest.value, desire.value, action.value].every(
      (v) => Number.isFinite(v) && v >= 0 && v <= 100,
    ) &&
    [budget.value, margin.value].every((v) => Number.isFinite(v) && v >= 0 && v <= 10000000000),
)
const counts = computed(() => {
  if (!valid.value) return [0, 0, 0, 0]
  const i = (audience.value * interest.value) / 100
  const d = (i * desire.value) / 100
  return [audience.value, i, d, (d * action.value) / 100]
})
const stages = computed(() => [
  {
    name: 'آگاهی',
    en: 'AWARENESS',
    value: counts.value[0] ?? 0,
    tip: 'محتوای مفید و معرفی برند، مخاطب مناسب را به جشنواره می‌رساند.',
    color: '#b5d9c6',
  },
  {
    name: 'علاقه',
    en: 'INTEREST',
    value: counts.value[1] ?? 0,
    tip: 'اطلاعات روشن محصول و مقایسهٔ قیمت، بازدیدکننده را به بررسی بیشتر دعوت می‌کند.',
    color: '#71b89a',
  },
  {
    name: 'اشتیاق',
    en: 'DESIRE',
    value: counts.value[2] ?? 0,
    tip: 'شرایط شفاف، اعتماد به برند و منفعت خرید، تردید را کاهش می‌دهند.',
    color: '#348d6b',
  },
  {
    name: 'اقدام',
    en: 'ACTION',
    value: counts.value[3] ?? 0,
    tip: 'ورود ساده، پیش‌فاکتور و مسیر خرید قابل فهم، تصمیم را به سفارش تبدیل می‌کنند.',
    color: '#145c46',
  },
])
const purchases = computed(() => Math.round(counts.value[3] ?? 0))
const conversion = computed(() =>
  audience.value > 0 && valid.value ? ((counts.value[3] ?? 0) / audience.value) * 100 : 0,
)
const cac = computed(() =>
  purchases.value > 0 ? Math.round(budget.value / purchases.value) : null,
)
const contribution = computed(() => purchases.value * margin.value - budget.value)
function width(index: number) {
  const count = counts.value[index] ?? 0
  return audience.value > 0 && valid.value
    ? Math.max(12, Math.sqrt(count / audience.value) * 100)
    : 12
}
function polygon(index: number) {
  const top = width(index) * 4.2
  const bottom = (index < 3 ? width(index + 1) : width(index) * 0.75) * 4.2
  const y = index * 100 + 12
  return `${240 - top / 2},${y} ${240 + top / 2},${y} ${240 + bottom / 2},${y + 86} ${240 - bottom / 2},${y + 86}`
}
const bottleneck = computed(() => {
  const rates = [interest.value, desire.value, action.value]
  return ['رسیدن به علاقه', 'رسیدن به اشتیاق', 'تبدیل به خرید'][rates.indexOf(Math.min(...rates))]
})
</script>
<template>
  <section id="growth-lab" class="growth-lab" aria-labelledby="growth-title">
    <header class="growth-heading">
      <div>
        <span class="section-kicker">آزمایشگاه رشد</span>
        <h3 id="growth-title">از یک نگاه، تا یک خرید.</h3>
      </div>
      <p>پارامترها را تغییر بده و ببین مخاطب در کدام بخش مسیر باقی می‌ماند.</p>
    </header>
    <p class="simulation-note">
      شبیه‌سازی آموزشی با اعداد فرضی؛ این خروجی‌ها آمار واقعی سایت یا پیش‌بینی قطعی فروش نیستند.
    </p>
    <div class="growth-presets" role="group" aria-label="سناریوهای قیف">
      <button
        v-for="(item, index) in presets"
        :key="item.label"
        class="button secondary compact"
        @click="preset(index)"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="growth-layout">
      <div class="growth-controls">
        <label class="field"
          >بازدید فرضی<input v-model.number="audience" type="number" min="0" max="1000000"
        /></label>
        <label class="growth-slider"
          >علاقه <output>{{ number(interest) }}٪</output
          ><input v-model.number="interest" type="range" min="0" max="100" aria-label="نرخ علاقه"
        /></label>
        <label class="growth-slider"
          >اشتیاق <output>{{ number(desire) }}٪</output
          ><input v-model.number="desire" type="range" min="0" max="100" aria-label="نرخ اشتیاق"
        /></label>
        <label class="growth-slider"
          >اقدام <output>{{ number(action) }}٪</output
          ><input v-model.number="action" type="range" min="0" max="100" aria-label="نرخ اقدام"
        /></label>
        <details>
          <summary>اقتصاد این سناریو</summary>
          <label class="field"
            >بودجه جذب (تومان)<input
              v-model.number="budget"
              type="number"
              min="0"
              max="10000000000" /></label
          ><label class="field"
            >حاشیه سود هر سفارش (تومان)<input
              v-model.number="margin"
              type="number"
              min="0"
              max="10000000000"
          /></label>
        </details>
      </div>
      <div class="growth-visual">
        <svg
          viewBox="0 0 480 420"
          class="funnel-svg"
          role="img"
          aria-label="قیف پویا از آگاهی تا خرید؛ اعداد دقیق در فهرست مراحل آمده‌اند"
        >
          <g
            v-for="(stage, index) in stages"
            :key="stage.name"
            :class="{ 'funnel-selected': selected === index }"
          >
            <path :d="`M${polygon(index)} Z`" :fill="stage.color" />
            <text
              x="240"
              :y="index * 100 + 64"
              text-anchor="middle"
              :fill="index > 1 ? '#ffffff' : '#173e30'"
            >
              {{ number(Math.round(stage.value)) }}
            </text>
          </g>
        </svg>
        <div class="growth-stage-list" role="group" aria-label="مراحل قیف">
          <button
            v-for="(stage, index) in stages"
            :key="stage.name"
            :aria-pressed="selected === index"
            @click="selected = index"
          >
            <span :style="{ background: stage.color }" class="stage-dot"></span
            ><span
              >{{ stage.name }}<small>{{ stage.en }}</small></span
            ><strong>{{ number(Math.round(stage.value)) }}</strong>
          </button>
        </div>
        <p class="funnel-hint">{{ stages[selected]?.tip }}</p>
        <small class="funnel-scale-note"
          >عرض‌ها با مقیاس جذر و حداقل عرض خوانا نمایش داده می‌شوند؛ مقدار دقیق هر مرحله کنار آن
          آمده است.</small
        >
      </div>
    </div>
    <p v-if="!valid" class="alert error" role="alert">
      بازدید باید عدد صحیح بین صفر و یک میلیون، نرخ‌ها بین صفر و صد و هزینه‌ها نامنفی و حداکثر ده
      میلیارد باشند.
    </p>
    <div v-else class="growth-results" role="status" aria-live="polite" aria-atomic="true">
      <div class="growth-main-result">
        <span>خرید برآوردی</span><strong>{{ number(purchases) }}</strong
        ><small
          >{{ conversion.toLocaleString('fa-IR', { maximumFractionDigits: 2 }) }}٪ تبدیل کل</small
        ><span class="sr-only">خرید برآوردی: {{ purchases }}</span>
      </div>
      <div>
        <span>هزینه جذب هر خریدار</span
        ><strong>{{ cac === null ? 'قابل محاسبه نیست' : `${money(cac)} تومان` }}</strong
        ><small>بودجه ÷ تعداد خرید برآوردی</small>
      </div>
      <div>
        <span>{{ contribution >= 0 ? 'مازاد پس از هزینه جذب' : 'کسری پس از هزینه جذب' }}</span
        ><strong>{{ money(Math.abs(contribution)) }} تومان</strong
        ><small>پیش از هزینه‌های ثابت و سایر هزینه‌ها</small>
      </div>
      <div>
        <span>بیشترین افت نسبی</span><strong>{{ bottleneck }}</strong
        ><small>ابتدا این گام را بررسی کن.</small>
      </div>
    </div>
  </section>
</template>
