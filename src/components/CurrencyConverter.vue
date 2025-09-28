<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRatesStore } from '@/stores/useRatesStore'

const store = useRatesStore()

onMounted(() => { store.bootstrap() })

const options = computed(() => Object.entries(store.currencies)
  .map(([code, name]) => ({ code, name }))
  .sort((a,b) => a.code.localeCompare(b.code)))

function onAmount(e: Event){
  const v = Number((e.target as HTMLInputElement).value)
  if (!Number.isFinite(v)) return
  store.setAmount(v)
}
</script>

<template>
  <div class="row-3" v-if="!store.error">
    <div>
      <label>Amount</label>
      <input type="number" min="0" step="0.01" :value="store.amount" @input="onAmount" />
      <div class="hint">Date: <span class="rate">{{ store.lastDate || '—' }}</span></div>
    </div>

    <div>
      <label>From</label>
      <select :value="store.base" @change="store.setBase(($event.target as HTMLSelectElement).value)">
        <option v-for="opt in options" :key="opt.code" :value="opt.code">
          {{ opt.code }} — {{ opt.name }}
        </option>
      </select>
    </div>

    <div>
      <label>To</label>
      <select :value="store.target" @change="store.setTarget(($event.target as HTMLSelectElement).value)">
        <option v-for="opt in options" :key="opt.code" :value="opt.code">
          {{ opt.code }} — {{ opt.name }}
        </option>
      </select>
    </div>

    <div style="grid-column:1/-1; display:flex; gap:8px; align-items:center; margin-top:8px;">
      <button class="button" @click="store.refreshRate" :disabled="store.loading">Refresh</button>
      <button class="button secondary" @click="store.swap" :disabled="store.loading">Swap</button>
      <span class="hint" v-if="store.rate">1 {{ store.base }} = <span class="rate">{{ store.rate }}</span> {{ store.target }}</span>
      <span class="hint" v-if="store.loading">Loading…</span>
    </div>

    <div style="grid-column:1/-1; margin-top:8px; font-size:18px;">
      <strong>{{ store.amount }}</strong> {{ store.base }} ≈
      <strong>{{ store.result }}</strong> {{ store.target }}
    </div>
  </div>

  <div v-else>
    <div class="hint">{{ store.error }}</div>
  </div>
</template>
