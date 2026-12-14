'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface VideoThumbnailProps {
  src: string
  /** Optional poster image (e.g. /images/videos/teknofest.jpg). Used instead of a video frame when given. */
  poster?: string
  alt?: string
  className?: string
}

/**
 * Shows a still frame of a video as its thumbnail.
 *
 * The earlier iOS crash came from several videos autoplaying in a loop at the
 * same time. This never plays anything: it loads only the video's metadata
 * and first frame, and only while the card is on screen. When the card
 * scrolls away the source is dropped again so the browser can free it.
 */
const VideoThumbnail = ({ src, poster, alt = '', className = '' }: VideoThumbnailProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (poster) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '200px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [poster])

  return (
    <div ref={ref} className={`absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 ${className}`}>
      {poster ? (
        <Image src={poster} alt={alt} fill sizes='(max-width: 768px) 100vw, 50vw' className='object-cover' />
      ) : (
        inView && (
          <video
            className='w-full h-full object-cover pointer-events-none'
            // #t= asks the browser to show a frame from half a second in (works on iOS too)
            src={`${src}#t=0.5`}
            muted
            playsInline
            preload='metadata'
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden='true'
          />
        )
      )}
    </div>
  )
}

export default VideoThumbnail
