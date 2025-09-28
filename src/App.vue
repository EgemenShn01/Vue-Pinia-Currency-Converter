<script setup lang="ts">
import CurrencyConverter from './components/CurrencyConverter.vue'
</script>

<template>
  <div class="container">
    <div class="card">
      <div class="title">Currency Converter</div>
      <div class="subtitle">Vue 3 + Pinia + Frankfurter API</div>
      <CurrencyConverter />
    </div>
    <div class="footer">
      <span>Rates by Frankfurter.app</span>
      <span>•</span>
      <a href="https://www.ecb.europa.eu/stats/eurofxref/" target="_blank">Source: ECB</a>
    </div>
  </div>
</template>
