'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import Portal from '../Portal'

interface VideoModalProps {
  src: string | null
  title?: string
  onClose: () => void
}

/**
 * One shared lightbox for every video on the site.
 *
 * - Only the browser's native controls are shown, so there is exactly one
 *   play/pause button (no custom overlay sitting on top of the player).
 * - The <video> only mounts while the modal is open, so nothing decodes in
 *   the background (keeps iOS Safari happy).
 * - Playback is started from code; if the browser blocks it, the native
 *   controls are still there for the user to press play.
 * - If the file can't load, a clear message is shown instead of a black box.
 */
const VideoModal = ({ src, title, onClose }: VideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!src) return
    setFailed(false)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      videoRef.current?.pause()
    }
  }, [src, onClose])

  // The player renders inside a Portal, which mounts one tick later, so start
  // playback when the <video> node actually attaches rather than in the effect.
  const attachVideo = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node
    if (!node) return
    const p = node.play()
    if (p) p.catch(() => {
      /* Autoplay blocked: the user can press play on the native controls. */
    })
  }, [])

  if (!src) return null

  return (
    <Portal>
      <div
        role='dialog'
        aria-modal='true'
        aria-label={title ?? 'Video player'}
        className='fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/95 p-4 sm:p-8 animate-[fadeIn_0.2s_ease-out]'
        onClick={onClose}
      >
        <div
          className='relative w-full max-w-5xl'
          onClick={(e) => e.stopPropagation()}
        >
          <div className='flex items-center justify-between gap-4 mb-3'>
            <p className='text-white font-semibold text-base sm:text-lg truncate'>{title}</p>
            <button
              type='button'
              onClick={onClose}
              aria-label='Close video'
              className='flex-shrink-0 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white'
            >
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2.5} strokeLinecap='round' aria-hidden='true' className='w-5 h-5'><path d='M6 6l12 12M18 6L6 18' /></svg>
            </button>
          </div>

          <div className='relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl'>
            {failed ? (
              <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white'>
                <Icon icon='solar:videocamera-slash-bold-duotone' className='text-5xl text-white/60' />
                <p className='text-white/80'>Sorry, this video could not be loaded.</p>
                <a
                  href={src}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='px-5 py-2.5 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark'
                >
                  Open video in a new tab
                </a>
              </div>
            ) : (
              <video
                ref={attachVideo}
                key={src}
                className='w-full h-full object-contain'
                src={src}
                controls
                playsInline
                preload='auto'
                controlsList='nodownload'
                onError={() => setFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </Portal>
  )
}

export default VideoModal
