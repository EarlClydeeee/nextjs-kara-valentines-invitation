'use client'

import { useState, useEffect, useRef } from 'react'
import PageTransition from './PageTransition'

export default function QuestionPage({ onYes }) {
  const [noClickCount, setNoClickCount] = useState(0)
  const [yesChecked, setYesChecked] = useState(false)
  const [ofCourseChecked, setOfCourseChecked] = useState(false)
  const confettiRef = useRef(null)

  useEffect(() => {
    import('canvas-confetti').then(mod => {
      confettiRef.current = mod.default
    })
  }, [])

  const handleNoClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (noClickCount < 5) {
      setNoClickCount(prev => prev + 1)
    }
  }

  const fireConfetti = () => {
    const confetti = confettiRef.current
    if (!confetti) return

    const colors = ['#FFB6C1', '#FF69B4', '#FF1493', '#FFC0CB', '#FFD700', '#FF6347', '#87CEEB', '#98FB98']
    confetti({ particleCount: 100, spread: 90, origin: { x: 0, y: 0.6 }, colors, startVelocity: 45 })
    confetti({ particleCount: 100, spread: 90, origin: { x: 1, y: 0.6 }, colors, startVelocity: 45 })
    confetti({ particleCount: 150, spread: 180, origin: { x: 0.5, y: 0.2 }, colors, startVelocity: 30 })
  }

  const handleYes = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setYesChecked(true)
    fireConfetti()
    setTimeout(() => onYes(), 1200)
  }

  const handleOfCourse = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setOfCourseChecked(true)
    fireConfetti()
    setTimeout(() => onYes(), 1200)
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-pink-100 via-pink-50 to-white">
        {/* Paper Page */}
        <div className="relative w-full max-w-2xl">
          {/* Main Paper Sheet */}
          <div 
            className="relative bg-gradient-to-br from-[#fffef9] to-[#fffcf5] shadow-2xl rounded-sm overflow-hidden"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 31px,
                  rgba(200, 200, 200, 0.06) 31px,
                  rgba(200, 200, 200, 0.06) 32px
                )
              `,
              border: '1px solid rgba(139, 69, 19, 0.1)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.9)'
            }}
          >
            {/* Decorative ribbon border top */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-pink-200 via-pink-100 to-transparent opacity-80"></div>
            
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 text-pink-300 text-4xl opacity-60">🎀</div>
            <div className="absolute top-4 right-4 text-pink-300 text-4xl opacity-60">🎀</div>
            <div className="absolute bottom-4 left-4 text-pink-300 text-4xl opacity-60">🌸</div>
            <div className="absolute bottom-4 right-4 text-pink-300 text-4xl opacity-60">🌸</div>
            
            {/* Content */}
            <div className="relative z-10 p-8 md:p-16 text-center">
              {/* Decorative header */}
              <div className="flex justify-center items-center gap-4 mb-6">
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                <div className="text-5xl">💕</div>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-serif mb-3" style={{ color: '#C9A0DC' }}>
                Will you be my
              </h2>
              <h1 className="text-5xl md:text-7xl font-serif mb-10 italic" style={{ fontFamily: 'Brush Script MT, cursive', color: '#E84C88' }}>
                Valentine?
              </h1>
              
              {/* Decorative divider */}
              <div className="flex justify-center items-center gap-3 mb-8">
                <div className="text-2xl text-pink-400">✿</div>
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                <div className="text-2xl text-pink-400">✿</div>
              </div>
              
              {noClickCount >= 5 && (
                <div className="mb-6 animate-fade-in">
                  <p className="text-lg md:text-xl font-serif font-bold" style={{ color: '#E84C88' }}>
                    No No No, that will not happen!
                  </p>
                </div>
              )}
              
              {/* Choice buttons with coquette style */}
              <div className="flex justify-center gap-6 md:gap-10 items-end flex-wrap mb-8">
                <button 
                  type="button"
                  className="flex flex-col items-center group"
                  onClick={handleYes}
                >
                  <div className={`w-14 h-14 md:w-16 md:h-16 border-3 rounded-lg mb-3 flex items-center justify-center transition-all ${
                    yesChecked 
                      ? 'border-pink-400 bg-pink-50' 
                      : 'border-pink-300 bg-white hover:bg-pink-50 group-hover:border-pink-400 group-hover:scale-110'
                  }`}
                  style={{ boxShadow: '0 4px 10px rgba(255, 182, 193, 0.3)' }}
                  >
                    {yesChecked && (
                      <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xl md:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Yes</span>
                </button>

                {noClickCount < 5 && (
                  <button 
                    type="button"
                    className="flex flex-col items-center group transition-all duration-300"
                    style={{
                      transform: `scale(${1 - (noClickCount * 0.15)})`,
                      opacity: 1 - (noClickCount * 0.15)
                    }}
                    onClick={handleNoClick}
                  >
                    <div className="w-14 h-14 md:w-16 md:h-16 border-3 border-gray-400 bg-white rounded-lg mb-3 flex items-center justify-center hover:bg-gray-50 transition-all group-hover:border-gray-500 group-hover:scale-110"
                    style={{ boxShadow: '0 4px 10px rgba(156, 163, 175, 0.2)' }}
                    >
                    </div>
                    <span className="text-xl md:text-2xl font-serif" style={{ color: '#8B7B9A' }}>No</span>
                  </button>
                )}
                
                <button 
                  type="button"
                  className="flex flex-col items-center group"
                  onClick={handleOfCourse}
                >
                  <div className={`w-14 h-14 md:w-16 md:h-16 border-3 rounded-lg mb-3 flex items-center justify-center transition-all ${
                    ofCourseChecked 
                      ? 'border-pink-400 bg-pink-50' 
                      : 'border-pink-300 bg-white hover:bg-pink-50 group-hover:border-pink-400 group-hover:scale-110'
                  }`}
                  style={{ boxShadow: '0 4px 10px rgba(255, 182, 193, 0.3)' }}
                  >
                    {ofCourseChecked && (
                      <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xl md:text-2xl font-serif" style={{ color: '#8B7B9A' }}>Of Course</span>
                </button>
              </div>
              
              {/* Decorative footer */}
              <div className="flex justify-center items-center gap-3">
                <div className="text-2xl text-pink-400">✿</div>
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                <div className="text-2xl text-pink-400">✿</div>
              </div>
            </div>
            
            {/* Decorative ribbon border bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-pink-200 via-pink-100 to-transparent opacity-80"></div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
