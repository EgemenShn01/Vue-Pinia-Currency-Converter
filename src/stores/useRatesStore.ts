import { defineStore } from 'pinia'
import { fetchCurrencies, fetchLatest, type Currencies } from '@/services/api'

const LS_KEY = 'cc.state.v1'

export const useRatesStore = defineStore('rates', {
  state: () => ({
    currencies: {} as Currencies,
    base: 'USD',
    target: 'TRY',
    amount: 100,
    loading: false,
    error: '' as string | null,
    lastDate: '' as string,
    rate: 0,
  }),
  getters: {
    result(state) { return +(state.amount * (state.rate || 0)).toFixed(4) },
    hasData: (s) => !!s.currencies && Object.keys(s.currencies).length > 0,
  },
  actions: {
    loadFromStorage() {
      try {
        const raw = localStorage.getItem(LS_KEY)
        if (!raw) return
        const parsed = JSON.parse(raw)
        this.$patch(parsed)
      } catch { /* ignore */ }
    },
    saveToStorage() {
      const snapshot = { base: this.base, target: this.target, amount: this.amount }
      localStorage.setItem(LS_KEY, JSON.stringify(snapshot))
    },
    async bootstrap() {
      this.loadFromStorage()
      if (!this.hasData) {
        this.loading = true
        try {
          this.currencies = await fetchCurrencies()
        } catch (e: any) {
          this.error = e?.message ?? 'Failed to load currencies'
        } finally { this.loading = false }
      }
      await this.refreshRate()
    },
    async refreshRate() {
      this.loading = true
      this.error = null
      try {
        const data = await fetchLatest(this.base, this.target)
        this.rate = data.rates[this.target]
        this.lastDate = data.date
      } catch (e: any) {
        this.error = e?.message ?? 'Failed to load rate'
      } finally {
        this.loading = false
        this.saveToStorage()
      }
    },
    swap() {
      const b = this.base
      this.base = this.target
      this.target = b
      this.refreshRate()
    },
    setAmount(v: number) { this.amount = v },
    setBase(v: string) { this.base = v; this.refreshRate() },
    setTarget(v: string) { this.target = v; this.refreshRate() },
  },
})
