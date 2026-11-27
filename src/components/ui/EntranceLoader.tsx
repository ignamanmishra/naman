import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const EntranceLoader: React.FC = () => {
  // Only show on first visit to the site per session
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem('nm_entrance_seen')
  })

  const [counter, setCounter] = useState(1)
  const counterRef = useRef(1)

  useEffect(() => {
    // If user already visited in this session, do not show
    if (sessionStorage.getItem('nm_entrance_seen')) {
      setVisible(false)
      return
    }

    const duration = 1000 // Fast and crisp 1.0s count
    const startTime = performance.now()
    let frameId: number

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Smooth ease-out curve (fast start, silky 60fps deceleration to 100)
      const eased = 1 - Math.pow(1 - progress, 2.8)
      const current = Math.min(100, Math.max(1, Math.round(eased * 100)))

      if (current !== counterRef.current) {
        counterRef.current = current
        setCounter(current)
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      } else {
        setCounter(100)
        // Brief moment at 100% then trigger center window open
        setTimeout(() => {
          sessionStorage.setItem('nm_entrance_seen', '1')
          setVisible(false)
        }, 160)
      }
    }

    frameId = requestAnimationFrame(step)

    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <div
          key="entrance-swirl-loader-wrapper"
          className="fixed inset-0 z-[100] overflow-hidden pointer-events-auto"
          role="status"
          aria-label="Loading systems"
        >
          {/* Left Door / Panel - Slides Left on Exit */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{
              x: '-100%',
              transition: { duration: 0.75, ease: [0.77, 0, 0.175, 1] },
            }}
            className="absolute top-0 left-0 bottom-0 w-1/2 bg-[#edf2ee] border-r border-black/5 shadow-2xl z-10"
          />

          {/* Right Door / Panel - Slides Right on Exit */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{
              x: '100%',
              transition: { duration: 0.75, ease: [0.77, 0, 0.175, 1] },
            }}
            className="absolute top-0 right-0 bottom-0 w-1/2 bg-[#edf2ee] border-l border-black/5 shadow-2xl z-10"
          />

          {/* Center Swirl Counter - Fades & Scales Smoothly during Window Opening */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.8,
              transition: { duration: 0.35, ease: 'easeOut' },
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-[#16221b] px-4 pointer-events-none"
          >
            {/* Ambient subtle terracotta glow */}
            <div className="absolute w-[420px] h-[420px] bg-[#e85429]/15 rounded-full blur-[100px] pointer-events-none" />

            {/* Concentric Rotating Rings Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              {/* Outer Ring 1 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-[14px] sm:border-[20px] border-[#e85429]/20"
              />

              {/* Middle Ring 2 - Reverse */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 13, ease: 'linear' }}
                className="absolute inset-4 sm:inset-6 rounded-full border-[10px] sm:border-[16px] border-[#e85429]/35"
              />

              {/* Inner Ring 3 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
                className="absolute inset-8 sm:inset-12 rounded-full border-[8px] sm:border-[12px] border-[#e85429]/55"
              />

              {/* Center Terracotta Circle with Smooth 60fps 1-100% Counter */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-gradient-to-tr from-[#e85429] via-[#f15b2a] to-[#ff7b54] shadow-[0_10px_40px_rgba(232,84,41,0.45)] flex flex-col items-center justify-center text-white text-center p-4 z-10"
              >
                <span className="font-serif font-bold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-none tabular-nums">
                  {counter}%
                </span>
                <span className="text-[10px] uppercase tracking-widest text-white/90 font-mono mt-1 font-semibold">
                  {counter === 100 ? 'OPEN' : 'SYSTEMS'}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
