'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import Portal from '@/app/components/Common/Portal'
import ProductImage from './ProductImage'
import { Product, formatPKR } from '@/app/data/products'
import { useCart } from '@/app/context/CartContext'

const ProductModal = ({ product, onClose }: { product: Product; onClose: () => void }) => {
  const { addToCart } = useCart()
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  // iOS-safe scroll lock (overflow:hidden, not position:fixed) + Escape to close.
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const groups = Array.from(new Set(product.inTheBox.map((i) => i.group ?? '')))
  const hasGroups = groups.some(Boolean)

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[10000] bg-black/70 flex items-end sm:items-center justify-center sm:p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={product.shortName}
      >
        <div
          className="relative bg-white w-full sm:max-w-5xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 h-0 flex justify-end">
            <button
              onClick={onClose}
              aria-label="Close"
              className="mt-4 mr-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-gray-500 hover:text-black"
            >
              <Icon icon="material-symbols:close-rounded" className="text-2xl" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
            {/* Gallery */}
            <div>
              <div className="relative aspect-square rounded-2xl bg-gray-50 overflow-hidden">
                <ProductImage
                  src={product.images[activeImage]}
                  alt={product.shortName}
                  sizes="(max-width: 768px) 100vw, 480px"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {product.images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setActiveImage(i)}
                      aria-label={`Show picture ${i + 1}`}
                      className={`relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 bg-gray-50 ${
                        i === activeImage ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <ProductImage src={src} alt="" sizes="64px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 pr-8">{product.name}</h2>
              <div className="text-3xl font-extrabold text-primary mb-6">{formatPKR(product.price)}</div>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <button
                  onClick={() => {
                    addToCart(product.id)
                    setAdded(true)
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-bold hover:bg-primary-dark transition-colors"
                >
                  <Icon icon="solar:cart-plus-bold" className="text-xl" />
                  {added ? 'Add Another' : 'Add to Cart'}
                </button>
                {added && (
                  <Link
                    href="/cart"
                    className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-4 rounded-full font-bold hover:bg-primary/5 transition-colors"
                  >
                    View Cart
                    <Icon icon="solar:arrow-right-bold" />
                  </Link>
                )}
              </div>
              {added && (
                <p className="-mt-5 mb-6 text-sm text-emerald-600 font-medium flex items-center gap-1">
                  <Icon icon="solar:check-circle-bold" /> Added to your cart
                </p>
              )}

              <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
              {product.tagline && <p className="font-semibold text-gray-800 mb-2">{product.tagline}</p>}
              {product.description.map((p, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-3">
                  {p}
                </p>
              ))}

              {product.highlights && (
                <ul className="space-y-3 mb-4">
                  {product.highlights.map((h) => (
                    <li key={h.title} className="text-gray-600 leading-relaxed">
                      <span className="font-semibold text-gray-900">{h.title}:</span> {h.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 md:px-10 pb-10">
            {product.keyDetails && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Key Details</h3>
                <table className="w-full text-sm border border-gray-100 rounded-xl overflow-hidden">
                  <tbody>
                    {product.keyDetails.map((d) => (
                      <tr key={d.label} className="border-b border-gray-100 last:border-0">
                        <th className="text-left font-semibold text-gray-700 bg-gray-50 px-4 py-2 w-2/5">{d.label}</th>
                        <td className="px-4 py-2 text-gray-600">{d.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className={product.keyDetails ? '' : 'lg:col-span-2'}>
              <h3 className="text-lg font-bold text-gray-900 mb-3">What&apos;s in the Box</h3>
              <table className="w-full text-sm border border-gray-100 rounded-xl overflow-hidden">
                <thead className="bg-gray-50 text-gray-700">
                  <tr>
                    {hasGroups && <th className="text-left px-4 py-2">Group</th>}
                    <th className="text-left px-4 py-2">Item</th>
                    <th className="text-right px-4 py-2">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {product.inTheBox.map((row, i) => {
                    const firstOfGroup = hasGroups && (i === 0 || product.inTheBox[i - 1].group !== row.group)
                    return (
                      <tr key={i} className={`border-t ${firstOfGroup && i > 0 ? 'border-gray-200' : 'border-gray-100'}`}>
                        {hasGroups && (
                          <td className="px-4 py-2 font-medium text-gray-700 align-top">{firstOfGroup ? row.group : ''}</td>
                        )}
                        <td className="px-4 py-2 text-gray-600">{row.item}</td>
                        <td className="px-4 py-2 text-gray-600 text-right">{row.quantity}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  )
}

export default ProductModal
