# Vue 3 + Pinia Currency Converter

Basit bir demo proje. **Vue 3 + TypeScript + Vite** ile geliştirildi, global state için **Pinia** kullanıldı. Döviz kurları [Frankfurter API](https://www.frankfurter.app/) üzerinden alınır.

## Özellikler

* Vue 3 `<script setup>` + TypeScript
* Pinia ile state management
* Gerçek zamanlı döviz kurları
* Swap ve refresh işlemleri
* localStorage ile son değerleri hatırlama

## Kurulum

```bash
npm install  
npm run dev   # http://localhost:5173
```

## Kullanım

* Tutar gir, base ve target seç.
* Refresh ile güncel kur çek.
* Swap ile kurları değiştir.

## Pinia

* Pinia, Vue 3 için modern ve resmi state management kütüphanesidir.
* Vuex’in yerini almıştır ve daha basit bir API sunar.
* Global state’i yönetmek için kullanılır.
* `defineStore` ile store tanımlanır:

  * **state** → uygulama verileri
  * **getters** → hesaplanmış değerler
  * **actions** → senkron veya asenkron fonksiyonlar
* Bileşenlerde `useRatesStore()` çağrılarak doğrudan state’e erişim ve güncelleme yapılır.
* Bu projede Pinia, seçilen para birimlerini, miktarı, son alınan kuru ve localStorage entegrasyonunu yönetmek için kullanılır.
* Böylece farklı bileşenler arasında veri tutarlılığı ve kalıcılık sağlanır.

<img width="1002" height="432" alt="image" src="https://github.com/user-attachments/assets/59cb784e-67de-475f-81fe-ec9b98a173a5" />



