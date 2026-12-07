<script setup>
const appTitle = 'Catatan Target Beli Barang'
const progressInfo = 'Progres 1 — Fondasi Vue, Hono & Cloudflare D1'

const sampleTargets = [
  { id: 1, name: 'Laptop Tugas Akhir', targetPrice: 7500000, saved: 2500000 },
  { id: 2, name: 'Meja Belajar Minimalis', targetPrice: 1200000, saved: 600000 }
]

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount)
</script>

<template>
  <main style="max-width: 720px; margin: 40px auto; padding: 0 16px; font-family: sans-serif;">
    <h1>{{ appTitle }}</h1>
    <p style="color: #555;">{{ progressInfo }}</p>

    <section style="margin-top: 24px;">
      <h2>Contoh Daftar Target Awal</h2>
      <ul style="padding-left: 20px;">
        <li v-for="item in sampleTargets" :key="item.id" style="margin-bottom: 12px;">
          <strong>{{ item.name }}</strong><br />
          Terkumpul: {{ formatRupiah(item.saved) }} / {{ formatRupiah(item.targetPrice) }}
        </li>
      </ul>
    </section>
  </main>
</template>


