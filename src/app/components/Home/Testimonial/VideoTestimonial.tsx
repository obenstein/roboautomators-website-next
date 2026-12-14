'use client'
import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import VideoModal from '../../Common/Video/VideoModal'
import VideoThumbnail from '../../Common/Video/VideoThumbnail'
import PlayIcon from '../../Common/Video/PlayIcon'

const STORY_VIDEO = 'https://kxl8iryehy.ufs.sh/f/7QpEUw0I9VQw3qHMqqr7bCXF1dG4BtVMu67eNmT8zaxIOoc3'

const VideoTestimonial = () => {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])

  return (
    <div className='mb-16 px-4 relative'>
      <div className='max-w-4xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className='relative'
        >
          <button
            type='button'
            aria-label='Play video: Student success story'
            onClick={() => setIsOpen(true)}
            className='relative block w-full text-left group aspect-video rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50'
          >
            <VideoThumbnail src={STORY_VIDEO} />
            <div className='absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10' />

            {/* Single play button */}
            <div className='absolute inset-0 flex items-center justify-center'>
              <div className='w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white/90 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300'>
                <PlayIcon className='w-8 h-8 sm:w-11 sm:h-11 text-primary ml-1' />
              </div>
            </div>

            <div className='absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-3'>
              <div className='flex flex-col gap-1'>
                <span className='flex items-center gap-2 text-white/90 text-[10px] sm:text-xs font-bold tracking-widest uppercase'>
                  <span className='w-2 h-2 bg-green-400 rounded-full' />
                  Student Success Story
                </span>
                <span className='text-white font-bold text-lg sm:text-2xl'>Watch Excellence in Action</span>
                <span className='text-white/75 text-sm hidden sm:block'>Hear directly from our students and parents</span>
              </div>
              <span className='hidden md:flex items-center gap-2 bg-black/40 border border-white/20 px-4 py-2 rounded-full'>
                <span className='flex gap-0.5'>
                  {[...Array(5)].map((_, i) => (
                    <Icon key={i} icon='solar:star-bold' className='text-yellow-400 text-base' />
                  ))}
                </span>
                <span className='text-white text-xs font-bold tracking-wider'>TRUSTED BY 7,500+ STUDENTS</span>
              </span>
            </div>
          </button>
        </motion.div>
      </div>

      <VideoModal src={isOpen ? STORY_VIDEO : null} title='Student success story' onClose={close} />
    </div>
  )
}

export default VideoTestimonial
