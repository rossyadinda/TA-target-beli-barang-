<script setup>
import { ref, onMounted } from 'vue'

const appTitle = 'Catatan Target Beli Barang'
const progressInfo = 'Progres 3 — Koneksi Vue ke Hono & Cloudflare D1'
const API_URL = ' https://backend.rossyadinda8.workers.dev'

const targets = ref([])
const name = ref('')
const targetPrice = ref('')
const savedAmount = ref(0)
const loading = ref(false)
const errorMsg = ref('')

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount || 0)

async function loadTargets() {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await fetch(`${API_URL}/api/targets`)
    const data = await res.json()
    targets.value = Array.isArray(data) ? data : (data.targets || data.results || [])
  } catch (err) {
    errorMsg.value = 'Gagal mengambil data dari backend.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

async function tambahTarget() {
  if (!name.value || !targetPrice.value) return
  errorMsg.value = ''
  try {
    const res = await fetch(`${API_URL}/api/targets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        item_name: name.value,
        target_price: Number(targetPrice.value),
        saved_amount: Number(savedAmount.value || 0),
      }),
    })
    if (!res.ok) throw new Error('Gagal menyimpan target')
    name.value = ''
    targetPrice.value = ''
    savedAmount.value = 0
    await loadTargets()
  } catch (err) {
    errorMsg.value = 'Gagal menambah target. Cek backend & nama kolom.'
    console.error(err)
  }
}

onMounted(loadTargets)
</script>

<template>
  <main style="max-width: 720px; margin: 40px auto; padding: 0 16px; font-family: sans-serif;">
    <h1>{{ appTitle }}</h1>
    <p>{{ progressInfo }}</p>

    <form @submit.prevent="tambahTarget" style="margin: 24px 0; display: grid; gap: 10px;">
      <input v-model="name" placeholder="Nama barang (misal: Sepatu)" required />
      <input v-model="targetPrice" type="number" placeholder="Harga target" required />
      <input v-model="savedAmount" type="number" placeholder="Sudah terkumpul (opsional)" />
      <button type="submit">Tambah Target</button>
    </form>

    <p v-if="errorMsg" style="color: red;">{{ errorMsg }}</p>
    <p v-if="loading">Memuat data...</p>

    <h2>Daftar Target</h2>
    <ul v-if="targets.length">
      <li v-for="item in targets" :key="item.id" style="margin-bottom: 12px;">
        <strong>{{ item.item_name ?? item.name }}</strong>
        Terkumpul: {{ formatRupiah(item.saved_amount ?? item.savedAmount) }}
        / {{ formatRupiah(item.target_price ?? item.targetPrice) }}
      </li>
    </ul>
    <p v-else-if="!loading">Belum ada target tersimpan di database.</p>
  </main>
</template>