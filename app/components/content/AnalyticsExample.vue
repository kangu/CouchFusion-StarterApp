<script setup lang="ts">
import { onMounted, ref } from 'vue'

defineProps({
  title: { type: String, default: 'Did the click count?' },
})

const { $analytics } = useNuxtApp()
const presses = ref(0)
const preview = ref(false)
const ready = ref(false)

onMounted(() => {
  ready.value = true
  preview.value = window.top !== window.self ||
    window.location.pathname.startsWith('/__couchfusion/') ||
    new URLSearchParams(window.location.search).has('inline-preview')
})

/** Exercise the installed tracker only from the public page. */
const testClick = () => {
  presses.value++
  if (ready.value && !preview.value && $analytics) {
    void $analytics.trackEvent('demo-click', { source: 'analytics-example' })
  }
}
</script>

<template>
  <section class="click-example" aria-label="Analytics example">
    <div class="click-example__sheet">
      <div>
        <h2>{{ title }}</h2>
        <p v-if="!ready">The counter starts at zero on each page load.</p>
        <p v-else-if="preview">This preview counts button presses here. Open the saved page to send a real test event.</p>
        <p v-else-if="!$analytics">This counter runs in your browser. The Analytics layer is off for this site.</p>
        <p v-else>Press the button, then look for <strong>demo-click</strong> in Analytics under Realtime.</p>
        <button type="button" class="ts-button" :disabled="!ready" @click="testClick">
          {{ !ready || preview || !$analytics ? 'Try the counter' : 'Send test click' }}
        </button>
      </div>
      <output aria-live="polite" aria-atomic="true">
        <strong>{{ presses }}</strong>
        <span>{{ presses === 1 ? 'press' : 'presses' }} since page load</span>
      </output>
    </div>
  </section>
</template>

<style scoped>
.click-example {
  container-type: inline-size;
  background: #f7f4e9;
  color: #152f2b;
  font: 400 1rem/1.5 system-ui, sans-serif;
}
.click-example__sheet {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(10rem, 0.6fr);
  align-items: center;
  gap: clamp(2rem, 6cqi, 6rem);
  margin-inline: auto;
  padding: clamp(2.4rem, 9cqi, 8rem) clamp(1.25rem, 7cqi, 6rem);
  max-width: 72rem;
}
h2 {
  margin: 0;
  font: 650 clamp(2.1rem, 5cqi, 4.2rem)/1.04 system-ui, sans-serif;
  letter-spacing: -.05em;
  overflow-wrap: anywhere;
}
p strong { white-space: nowrap; }
p {
  margin: 1.25rem 0 1.65rem;
  color: #3a514b;
  max-width: 37ch;
  font-size: clamp(1rem, 1.65cqi, 1.2rem);
}
output {
  display: grid;
  justify-items: center;
  gap: .75rem;
  text-align: center;
}
output strong {
  font: 650 clamp(6rem, 15cqi, 13rem)/1 system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.06em;
  color: #096259;
  overflow-wrap: anywhere;
  max-width: 100%;
}
.ts-button {
  appearance: none;
  border: 2px solid #142723;
  border-radius: .24rem;
  padding: .8rem 1.4rem;
  min-height: 3.125rem;
  background: #ff7445;
  color: #162621;
  box-shadow: .2rem .2rem #142723;
  font: 650 1.02rem/1.3 system-ui, sans-serif;
  cursor: pointer;
  touch-action: manipulation;
}
.ts-button:hover { background: #ff8a60; }
.ts-button:focus-visible { outline: 3px solid #096259; outline-offset: .45rem; }
.ts-button:active { transform: translate(.15rem, .15rem); box-shadow: .05rem .05rem #142723; }
@container (max-width: 40rem) {
  .click-example__sheet { grid-template-columns: minmax(0, 1fr); }
  output { display: flex; flex-wrap: wrap; text-align: left; align-items: center; gap: 1.25rem; }
  output strong { font-size: 4.75rem; }
  output span { max-width: 11ch; }
}
@media (prefers-reduced-motion: no-preference) {
  .ts-button { transition: background .15s, box-shadow .15s, transform .15s; }
}
</style>
