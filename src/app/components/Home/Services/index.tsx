'use client'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import Link from 'next/link'
import { LMS_URL } from '@/app/config/links'

type Service = {
  title: string
  description: string
  icon: string
  color: string
  delay: number
  href?: string
  cta?: string
}

const Services = () => {
  const services: Service[] = [
    {
      title: 'Online Courses',
      description: 'Learn robotics and coding from home with live sessions, hands-on exercises, and STEM projects.',
      icon: 'solar:videocamera-record-bold-duotone',
      color: 'bg-blue-500',
      delay: 0.1,
      href: LMS_URL,
      cta: 'Explore Courses',
    },
    {
      title: 'After-School Programs',
      description: 'Join on-site classes to build robots, code, and collaborate on exciting STEM projects.',
      icon: 'solar:users-group-two-rounded-bold-duotone',
      color: 'bg-purple-500',
      delay: 0.2,
      href: '/registration',
      cta: 'Register Now',
    },
    {
      title: 'Summer & Winter Camps',
      description: 'Participate in intensive workshops with fun robotics projects, coding challenges, and team competitions.',
      icon: 'solar:calendar-bold-duotone',
      color: 'bg-emerald-500',
      delay: 0.3,
    },
    {
      title: 'School Partnerships',
      description: 'We partner with schools to provide a full robotics and coding curriculum, giving students hands-on STEM experience in class.',
      icon: 'solar:buildings-bold-duotone',
      color: 'bg-orange-500',
      delay: 0.4,
      href: '/registration',
      cta: 'Register Now',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive robotics and STEM education tailored for students, schools, and enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const card = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: service.delay }}
                whileHover={service.href ? { y: -10 } : undefined}
                className={`group relative flex flex-col items-center text-center p-8 rounded-[2rem] bg-gray-50 border border-gray-100/50 transition-all duration-300 h-full ${
                  service.href ? 'hover:bg-white hover:shadow-2xl hover:border-transparent' : ''
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 shadow-lg ${service.href ? 'group-hover:scale-110' : ''} transition-transform duration-300`}>
                  <Icon icon={service.icon} className="text-3xl text-white" />
                </div>

                <h3 className={`text-xl font-bold text-gray-900 mb-4 transition-colors ${service.href ? 'group-hover:text-primary' : ''}`}>
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>

                {service.href && service.cta && (
                  <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-4 transition-all">
                    <span>{service.cta}</span>
                    <Icon icon="solar:arrow-right-bold" />
                  </div>
                )}
              </motion.div>
            )

            if (!service.href) return <div key={index}>{card}</div>

            return service.href.startsWith('http') ? (
              <a key={index} href={service.href} target="_blank" rel="noopener noreferrer">
                {card}
              </a>
            ) : (
              <Link key={index} href={service.href}>
                {card}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
