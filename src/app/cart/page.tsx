'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { useCart } from '@/app/context/CartContext'
import { getProduct, deliveryFeeFor, formatPKR, DELIVERY_FEE_KARACHI } from '@/app/data/products'
import ProductImage from '@/app/components/Products/ProductImage'
import { ORDER_ENDPOINT } from '@/app/config/links'

const emptyForm = {
  fullName: '',
  country: 'Pakistan',
  city: '',
  address: '',
  postalCode: '',
  phone: '',
  email: '',
}

const inputClass =
  'w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 focus:border-primary focus:outline-none transition-all bg-white'

const makeOrderId = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `RA-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
}

const CartPage = () => {
  const { lines, subtotal, setQuantity, removeFromCart, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null)

  const deliveryFee = form.city.trim() ? deliveryFeeFor(form.city) : null
  const total = subtotal + (deliveryFee ?? 0)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!lines.length) return
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid mobile number.')
      return
    }

    const orderId = makeOrderId()
    const fee = deliveryFeeFor(form.city)
    const items = lines.map((l) => {
      const p = getProduct(l.productId)!
      return { name: p.shortName, unitPrice: p.price, quantity: l.quantity, lineTotal: p.price * l.quantity }
    })

    setSubmitting(true)
    try {
      // Same Google Apps Script the registration forms post to. no-cors means we
      // cannot read the reply; a network failure still throws and is reported.
      await fetch(ORDER_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
          program: 'Product Order',
          orderId,
          ...form,
          items: items.map((i) => `${i.name} x${i.quantity} @ ${i.unitPrice} = ${i.lineTotal}`).join('; '),
          itemsJson: JSON.stringify(items),
          subtotal,
          deliveryFee: fee,
          total: subtotal + fee,
          placedAt: new Date().toISOString(),
        }),
      })
      setPlacedOrderId(orderId)
      clearCart()
      setForm(emptyForm)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error('Order submission failed:', err)
      setError('We could not place your order. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (placedOrderId) {
    return (
      <main className="pt-32 pb-24 bg-gray-50/50 min-h-screen">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="bg-white rounded-[2.5rem] p-10 md:p-14 shadow-xl border border-gray-100 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-6">
              <Icon icon="solar:check-circle-bold" className="text-5xl text-emerald-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed</h1>
            <p className="text-lg text-gray-600 mb-2">
              Thank you for placing your order. You will receive the payment details in a while.
            </p>
            <p className="text-sm text-gray-400 mb-8">Order reference: {placedOrderId}</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="pt-32 pb-24 bg-gray-50/50 min-h-screen">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <h1 className="text-4xl font-bold text-gray-900">Your Cart</h1>
          <Link href="/products" className="text-primary font-bold flex items-center gap-1">
            <Icon icon="solar:alt-arrow-left-bold" />
            Continue Shopping
          </Link>
        </div>

        {lines.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-12 text-center border border-gray-100">
            <Icon icon="solar:cart-large-2-bold-duotone" className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-lg text-gray-600 mb-6">Your cart is empty.</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Cart items */}
            <section className="lg:col-span-2 bg-white rounded-[2rem] p-6 border border-gray-100 space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Items</h2>
              {lines.map((line) => {
                const product = getProduct(line.productId)
                if (!product) return null
                return (
                  <div key={line.productId} className="flex gap-4">
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-xl bg-gray-50 overflow-hidden">
                      <ProductImage src={product.images[0]} alt={product.shortName} sizes="80px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 leading-snug">{product.shortName}</p>
                      <p className="text-sm text-gray-500 mb-2">{formatPKR(product.price)}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border-2 border-gray-100 rounded-full">
                          <button
                            type="button"
                            onClick={() => setQuantity(line.productId, line.quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center text-gray-600"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-semibold" aria-live="polite">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(line.productId, line.quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center text-gray-600"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId)}
                          className="text-sm text-gray-400 hover:text-red-500"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="font-bold text-gray-900 whitespace-nowrap">
                      {formatPKR(product.price * line.quantity)}
                    </div>
                  </div>
                )
              })}
            </section>

            {/* Order form + summary */}
            <form onSubmit={onSubmit} className="lg:col-span-3 bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="sm:col-span-2 block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Full Name</span>
                  <input name="fullName" required value={form.fullName} onChange={onChange} autoComplete="name" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Country</span>
                  <input name="country" required value={form.country} onChange={onChange} autoComplete="country-name" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">City</span>
                  <input name="city" required value={form.city} onChange={onChange} autoComplete="address-level2" placeholder="e.g. Karachi" className={inputClass} />
                </label>
                <label className="sm:col-span-2 block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Full Address</span>
                  <textarea name="address" required rows={3} value={form.address} onChange={onChange} autoComplete="street-address" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Postal Code</span>
                  <input name="postalCode" required value={form.postalCode} onChange={onChange} autoComplete="postal-code" inputMode="numeric" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</span>
                  <input name="phone" type="tel" required value={form.phone} onChange={onChange} autoComplete="tel" placeholder="03XX XXXXXXX" className={inputClass} />
                </label>
                <label className="sm:col-span-2 block">
                  <span className="block text-sm font-bold text-gray-700 mb-2">Email Address</span>
                  <input name="email" type="email" required value={form.email} onChange={onChange} autoComplete="email" className={inputClass} />
                </label>
              </div>

              {/* Summary */}
              <div className="mt-8 rounded-2xl bg-gray-50 p-6 space-y-3">
                <h3 className="font-bold text-gray-900 mb-2">Order Summary</h3>
                {lines.map((line) => {
                  const p = getProduct(line.productId)
                  if (!p) return null
                  return (
                    <div key={line.productId} className="flex justify-between gap-4 text-sm text-gray-600">
                      <span>
                        {p.shortName} ({formatPKR(p.price)} x {line.quantity})
                      </span>
                      <span className="whitespace-nowrap">{formatPKR(p.price * line.quantity)}</span>
                    </div>
                  )
                })}
                <div className="flex justify-between text-sm text-gray-600">
                  <span>
                    Delivery fee
                    {deliveryFee !== null && (deliveryFee === DELIVERY_FEE_KARACHI ? ' (Karachi)' : ' (outside Karachi)')}
                  </span>
                  <span className="whitespace-nowrap">
                    {deliveryFee === null ? 'Enter your city' : formatPKR(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200 text-lg font-extrabold text-gray-900">
                  <span>Total</span>
                  <span>{formatPKR(total)}</span>
                </div>
              </div>

              {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-colors disabled:opacity-60"
              >
                {submitting ? 'Placing Order...' : 'Confirm Order'}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}

export default CartPage
