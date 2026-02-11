'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import PageTransition from './PageTransition'

export default function CountdownPage({ onNext }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const valentinesDay = new Date('2026-02-14T20:00:00').getTime()
      const now = new Date().getTime()
      const difference = valentinesDay - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center p-2 md:p-4 relative">
        {/* Background */}
        <Image
          src="/LetterBG.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        
        {/* Content */}
        <div className="relative z-10 text-center w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl px-2">
          {/* Letter Paper Card */}
          <div className="relative w-full">
            
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 md:px-16 md:py-20 lg:px-20 lg:py-24">
              <h2 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif mb-8 font-bold" style={{ fontFamily: 'Brush Script MT, cursive', color: '#E84C88' }}>
                Valentine's Day
              </h2>
              
              <p className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-serif mb-8" style={{ color: '#000000' }}>
                is coming in
              </p>
              
              {/* Live Countdown Grid */}
              <div className="grid grid-cols-4 gap-3 md:gap-6 lg:gap-8 mb-8 w-full max-w-4xl">
                <div className="flex flex-col items-center">
                  <div className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-2" style={{ color: '#E84C88' }}>
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <p className="text-sm md:text-xl lg:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Days</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-2" style={{ color: '#E84C88' }}>
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <p className="text-sm md:text-xl lg:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Hours</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-2" style={{ color: '#E84C88' }}>
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <p className="text-sm md:text-xl lg:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Minutes</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-2" style={{ color: '#E84C88' }}>
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <p className="text-sm md:text-xl lg:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Seconds</p>
                </div>
              </div>
              
              <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-serif italic mb-10" style={{ color: '#000000' }}>
                Wait natin, lapit na
              </p>
              
              <button
                onClick={onNext}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-300 to-pink-400 text-white px-12 py-4 md:px-16 md:py-5 lg:px-20 lg:py-6 rounded-full text-xl md:text-2xl lg:text-3xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-pink-200 focus:outline-none focus:ring-4 focus:ring-pink-300 active:scale-95"
              >
                <span>Continue</span>
                <svg
                  className="w-7 h-7 md:w-8 md:h-8 animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 17l5-5m0 0l-5-5m5 5H6" />
                </svg>
              </button>

              {/* Decorative footer */}
              <div className="flex justify-center items-center gap-3 mt-8">
                <div className="text-2xl text-pink-400">✿</div>
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                <div className="text-2xl text-pink-400">✿</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
