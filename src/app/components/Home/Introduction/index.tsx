'use client'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { useCallback, useState } from 'react'
import VideoModal from '../../Common/Video/VideoModal'
import VideoThumbnail from '../../Common/Video/VideoThumbnail'
import PlayIcon from '../../Common/Video/PlayIcon'

const ARY_VIDEO = 'https://kxl8iryehy.ufs.sh/f/7QpEUw0I9VQw7xIkuj0I9VQwzJvbSW6XUeMlhTtipjkRHNox'

const Introduction = () => {
  const [isOpen, setIsOpen] = useState(false)
  const close = useCallback(() => setIsOpen(false), [])

  return (
    <section id="about-us" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Hands-On Robotics Education for the <span className="text-primary">Next Generation</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Founded in November 2022, RoboAutomators has quickly become a leader in STEM education in Pakistan. We provide hands-on robotics, AI, and coding education for students aged 6 and above through engaging projects and real-world applications.
            </p>  
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              From organizing and managing massive competitions at Karachi Youth Summit (2026) and Pakistan&apos;s Largest Technology Event, TeknoFest (2024 &amp; 2025), to hosting productive summer and winter camps, our mission is to prepare students for the fourth industrial revolution through interactive, joy-filled learning.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:lightbulb-bold-duotone" className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">STEM Skills</h4>
                  <p className="text-sm text-gray-500">Developing core technical foundations.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:settings-bold-duotone" className="text-2xl text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Problem Solving</h4>
                  <p className="text-sm text-gray-500">Critical thinking via experimentation.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Card — static poster thumbnail, video only loads on click */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <button
              type="button"
              aria-label="Play video: Watch our journey on ARY News"
              className="relative block w-full text-left group rounded-[2rem] overflow-hidden shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              onClick={() => setIsOpen(true)}
            >
              <div className="aspect-video relative bg-slate-800">
                <VideoThumbnail src={ARY_VIDEO} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 group-hover:via-black/10 transition-colors duration-500" />

                {/* Single play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <PlayIcon className="w-8 h-8 sm:w-9 sm:h-9 text-primary ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-white/90 text-[10px] font-bold tracking-widest uppercase">Featured on National TV</span>
                  </div>
                  <p className="text-white font-bold text-base sm:text-lg">Watch our Journey on ARY News</p>
                  <p className="text-white/80 text-sm hidden sm:block">Showcasing innovation and STEM excellence on Good Morning Pakistan.</p>
                </div>
              </div>
            </button>
          </motion.div>

        </div>
      </div>

      <VideoModal
        src={isOpen ? ARY_VIDEO : null}
        title="RoboAutomators on ARY News"
        onClose={close}
      />
    </section>
  )
}

export default Introduction
