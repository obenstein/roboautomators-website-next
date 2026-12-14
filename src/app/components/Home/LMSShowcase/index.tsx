'use client'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import Link from 'next/link'
import { LMS_URL } from '@/app/config/links'

const LMSShowcase = () => {
  const features = [
    {
      icon: 'solar:videocamera-record-bold-duotone',
      title: 'Online Courses',
      description: 'Robotics, coding and AI courses you can follow from home.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: 'solar:users-group-rounded-bold-duotone',
      title: 'Live Sessions',
      description: 'Learn with our mentors in interactive live classes.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: 'solar:box-bold-duotone',
      title: 'Hands-On Kits',
      description: 'Build real projects at home with our robotics and Arduino kits.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: 'solar:chart-2-bold-duotone',
      title: 'Track Progress',
      description: 'All your lessons and progress in one place on our LMS.',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="lms" className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-24 overflow-hidden">
      {/* Static decorative elements (no infinite animations: iOS GPU memory). */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-6 py-2 bg-white/10 rounded-full border border-white/20 text-white/90 font-semibold text-sm tracking-widest uppercase">
            Now Live: RoboAutomators LMS
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            Learn Robotics <span className="text-primary">Online</span>, From Anywhere
          </h2>

          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10">
            Our new Learning Management System brings RoboAutomators courses online. Join a course, attend live
            sessions and keep all your learning in one place.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={LMS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform"
            >
              <Icon icon="solar:square-academic-cap-bold-duotone" className="text-2xl" />
              Go to LMS
            </a>
            <Link
              href="/registration"
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Register for a Course
              <Icon icon="solar:arrow-right-bold" />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              className="bg-white rounded-2xl p-6 shadow-xl"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                <Icon icon={feature.icon} className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LMSShowcase
