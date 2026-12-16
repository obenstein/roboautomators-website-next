// src/app/api/orders/route.ts
// Receives an order from the cart page, prices it from the product catalogue
// (never from the browser), and sends it to the registration Apps Script, which
// writes it to the "Orders" tab of the registration spreadsheet
// (google-apps-script/orders-tab.gs).
import { NextResponse } from 'next/server'
import { getProduct, deliveryFeeFor } from '@/app/data/products'
import { REGISTRATION_SCRIPT_URL } from '@/app/config/links'

export const dynamic = 'force-dynamic'

type IncomingOrder = {
  fullName?: unknown
  country?: unknown
  city?: unknown
  address?: unknown
  postalCode?: unknown
  phone?: unknown
  email?: unknown
  lines?: unknown
}

const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

const makeOrderId = () => {
  // Order date in Pakistan time, plus a short random suffix.
  const pkt = new Date(Date.now() + 5 * 60 * 60 * 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${pkt.getUTCFullYear()}${pad(pkt.getUTCMonth() + 1)}${pad(pkt.getUTCDate())}`
  return `RA-${date}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
}

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status })

async function sendToSheet(payload: Record<string, unknown>) {
  let lastError = 'unknown error'
  // Two tries: Apps Script occasionally times out on a cold start. The script
  // ignores an Order ID it already has, so a retry never makes a duplicate row.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(REGISTRATION_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ program: 'Product Order', ...payload }),
        redirect: 'follow',
        cache: 'no-store',
        signal: AbortSignal.timeout(20000),
      })
      const text = await res.text()
      let data: { ok?: boolean; error?: string } | null = null
      try {
        data = JSON.parse(text)
      } catch {
        /* not JSON */
      }
      if (res.ok && data?.ok === true) return { ok: true as const }
      if (res.ok && (data === null || typeof data.ok !== 'boolean')) {
        // The script answered but without handleOrder's {"ok": true} reply,
        // so orders-tab.gs is not hooked into its doPost yet. Keep taking the
        // order (as the site did before) but leave a clear trace in the logs.
        console.warn('Registration script reply was not from handleOrder; is orders-tab.gs set up?', text.slice(0, 200))
        return { ok: true as const }
      }
      lastError = data?.error || `script replied ${res.status}: ${text.slice(0, 200)}`
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
    }
  }
  return { ok: false as const, error: lastError }
}

export async function POST(request: Request) {
  let body: IncomingOrder
  try {
    body = await request.json()
  } catch {
    return bad('Invalid order.')
  }

  const customer = {
    fullName: str(body.fullName, 120),
    country: str(body.country, 80),
    city: str(body.city, 80),
    address: str(body.address, 500),
    postalCode: str(body.postalCode, 20),
    phone: str(body.phone, 30),
    email: str(body.email, 160),
  }
  for (const [field, value] of Object.entries(customer)) {
    if (!value) return bad(`Please fill in ${field === 'fullName' ? 'your full name' : `the ${field} field`}.`)
  }
  if (customer.phone.replace(/\D/g, '').length < 10) return bad('Please enter a valid mobile number.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return bad('Please enter a valid email address.')

  if (!Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 50) {
    return bad('Your cart is empty.')
  }
  const items = []
  for (const raw of body.lines as { productId?: unknown; quantity?: unknown }[]) {
    const product = getProduct(String(raw?.productId ?? ''))
    const quantity = Math.floor(Number(raw?.quantity))
    if (!product || !Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
      return bad('Your cart has an item we could not find. Please refresh the page and try again.')
    }
    items.push({ name: product.shortName, unitPrice: product.price, quantity, lineTotal: product.price * quantity })
  }

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0)
  const deliveryFee = deliveryFeeFor(customer.city)
  const orderId = makeOrderId()

  const result = await sendToSheet({
    orderId,
    placedAt: new Date().toISOString(),
    ...customer,
    items: items.map((i) => `${i.name} x${i.quantity} @ ${i.unitPrice} = ${i.lineTotal}`).join('\n'),
    totalQuantity: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  })

  if (!result.ok) {
    console.error(`Order ${orderId} was not recorded in the sheet:`, result.error)
    return bad('We could not place your order right now. Please try again in a moment.', 502)
  }
  return NextResponse.json({ ok: true, orderId, subtotal, deliveryFee, total: subtotal + deliveryFee })
}
