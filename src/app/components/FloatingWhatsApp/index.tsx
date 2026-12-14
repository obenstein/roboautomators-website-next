'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'

const FloatingWhatsApp = () => {
  const phoneNumber = '923073744526'
  const message = 'Hello RoboAutomators! I have a question about your courses.'
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Small delay to match the previous 1s framer delay
    const timer = setTimeout(() => {
      setMounted(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-30 transition-all duration-500 ease-out origin-bottom-left ${
        mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
      }`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex items-center justify-center rounded-full"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-green-400 opacity-60 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_3]"
        ></span>

        <div className="relative bg-white text-gray-900 p-3.5 rounded-full shadow-2xl transition-transform duration-300 group-hover:scale-105 flex items-center border border-gray-100">
          <span className="inline-flex w-[30px] h-[30px] flex-shrink-0"><Icon icon="logos:whatsapp-icon" width={30} height={30} /></span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 ease-in-out font-bold">
            Chat with us
          </span>
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full mb-4 left-0 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none border border-gray-100 w-max">
          Questions? We&apos;re online!
        </div>
      </a>
    </div>
  )
}

export default FloatingWhatsApp
