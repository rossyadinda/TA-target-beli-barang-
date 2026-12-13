import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', cors())

app.get('/', (c) => {
  return c.json({ message: 'API Target Beli Barang berjalan (Progres 2)' })
})

app.get('/api/targets', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT * FROM purchase_targets ORDER BY id DESC')
    .all()

  return c.json({ data: results })
})

app.post('/api/targets', async (c) => {
  const body = await c.req.json()
  const itemName = String(body.item_name ?? '').trim()
  const targetPrice = Number(body.target_price)
  const savedAmount = body.saved_amount !== undefined ? Number(body.saved_amount) : 0
  const category = body.category ? String(body.category).trim() : 'Umum'
  const notes = body.notes ? String(body.notes).trim() : null

  if (!itemName || Number.isNaN(targetPrice) || targetPrice <= 0) {
    return c.json({ error: 'item_name wajib diisi dan target_price harus lebih dari 0' }, 400)
  }

  if (Number.isNaN(savedAmount) || savedAmount < 0) {
    return c.json({ error: 'saved_amount tidak boleh negatif' }, 400)
  }

  const result = await c.env.DB
    .prepare(
      `INSERT INTO purchase_targets (item_name, target_price, saved_amount, category, notes)
       VALUES (?, ?, ?, ?, ?)`
    )
    .bind(itemName, targetPrice, savedAmount, category, notes)
    .run()

  return c.json(
    {
      message: 'Target beli barang berhasil ditambahkan',
      id: result.meta.last_row_id,
    },
    201
  )
})

export default app 