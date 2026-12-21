<script setup lang="ts">
import { computed, ref } from 'vue'
import { money } from '~/utils/format'
const retail = ref(120000)
const festival = ref(95000)
const quantity = ref(1)
const shipping = ref(0)
const valid = computed(
  () =>
    [retail.value, festival.value, quantity.value, shipping.value].every(Number.isFinite) &&
    retail.value > 0 &&
    festival.value > 0 &&
    Number.isInteger(quantity.value) &&
    quantity.value > 0 &&
    shipping.value >= 0,
)
const net = computed(() => (retail.value - festival.value) * quantity.value - shipping.value)
const flow = ref('data')
</script>
<template>
  <section class="business-section">
    <h3>ماشین‌حساب منفعت اقتصادی</h3>
    <p>
      مبلغ‌ها به تومان‌اند؛ این محاسبهٔ شخصی است و پیش‌بینی بازار نیست. هزینهٔ ارسال اینجا هزینهٔ
      اضافی خرید جشنواره نسبت به گزینهٔ مقایسه است.
    </p>
    <div class="form-grid">
      <label class="field">قیمت عادی<input v-model.number="retail" type="number" min="1" /></label>
      <label class="field"
        >قیمت جشنواره<input v-model.number="festival" type="number" min="1"
      /></label>
      <label class="field"
        >تعداد<input v-model.number="quantity" type="number" min="1" step="1"
      /></label>
      <label class="field"
        >هزینهٔ اضافی ارسال<input v-model.number="shipping" type="number" min="0"
      /></label>
    </div>
    <p v-if="!valid" class="alert error" role="alert">
      قیمت و تعداد مثبت و هزینهٔ ارسال نامنفی وارد کنید؛ تعداد باید صحیح باشد.
    </p>
    <p v-else role="status">
      {{ net >= 0 ? 'صرفه‌جویی خالص' : 'هزینهٔ بیشتر نسبت به خرید عادی' }}:
      {{ money(Math.abs(net)) }} تومان
    </p>
    <h3>گردش داده و اعتبار</h3>
    <div class="button-row">
      <button class="button secondary" :aria-pressed="flow === 'data'" @click="flow = 'data'">
        جریان داده</button
      ><button class="button secondary" :aria-pressed="flow === 'credit'" @click="flow = 'credit'">
        جریان اعتبار
      </button>
    </div>
    <p v-if="flow === 'data'" role="status">
      برند ← ثبت کالا و جشنواره ← پلتفرم ← نمایش قیمت و ظرفیت ← مشتری ← رزرو و پیگیری سفارش
    </p>
    <p v-else role="status">
      شارژ نمایشی مشتری ← کیف پول ← کسر هنگام رزرو ← سفارش موفق؛ در لغو، بازگشت اعتبار به مشتری.
      تسویهٔ بانکی با برند در این نسخه پیاده نشده است.
    </p>
  </section>
</template>
