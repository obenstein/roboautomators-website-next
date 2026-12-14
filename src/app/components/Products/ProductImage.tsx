import Image from 'next/image'
import { Icon } from '@iconify/react'

/** Product picture, or a neutral placeholder when the picture is not available yet. */
const ProductImage = ({ src, alt, sizes, className = '' }: { src?: string; alt: string; sizes: string; className?: string }) =>
  src ? (
    <Image src={src} alt={alt} fill sizes={sizes} className={`object-contain ${className}`} />
  ) : (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
      <Icon icon="solar:box-bold-duotone" className="text-6xl mb-2" />
      <span className="text-sm font-medium">Picture coming soon</span>
    </div>
  )

export default ProductImage
