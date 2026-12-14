'use client'
import { useCallback, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { products, formatPKR, Product } from '@/app/data/products'
import ProductImage from '@/app/components/Products/ProductImage'
import ProductModal from '@/app/components/Products/ProductModal'
import { useCart } from '@/app/context/CartContext'

const ProductsPage = () => {
  const [selected, setSelected] = useState<Product | null>(null)
  const { itemCount } = useCart()
  const close = useCallback(() => setSelected(null), [])

  return (
    <main className="pt-32 pb-24 bg-gray-50/50 min-h-screen">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-14">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Shop</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Robotics &amp; Arduino <span className="text-primary">Kits</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Build, code and create at home with the kits we use in our classes. Delivered across Pakistan.
          </p>
          {itemCount > 0 && (
            <Link
              href="/cart"
              className="mt-8 inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
            >
              <Icon icon="solar:cart-large-2-bold" className="text-xl" />
              View Cart ({itemCount})
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
            >
              <button
                onClick={() => setSelected(product)}
                className="relative aspect-[4/3] bg-gray-50"
                aria-label={`View ${product.shortName}`}
              >
                <ProductImage
                  src={product.images[0]}
                  alt={product.shortName}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="p-4"
                />
              </button>
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-gray-900 mb-1">{product.shortName}</h2>
                {product.tagline && <p className="text-gray-500 text-sm mb-4">{product.tagline}</p>}
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-xl font-extrabold text-gray-900">{formatPKR(product.price)}</span>
                  <button
                    onClick={() => setSelected(product)}
                    className="inline-flex items-center gap-1 text-primary font-bold hover:gap-2 transition-all"
                  >
                    Learn More
                    <Icon icon="solar:alt-arrow-right-bold" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={close} />}
    </main>
  )
}

export default ProductsPage
