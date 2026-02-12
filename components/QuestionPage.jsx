'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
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
      <div className="min-h-screen flex items-center justify-center p-2 md:p-4 relative overflow-hidden">
        {/* Background */}
        <Image
          src="/LetterBG.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        
        {/* Animated floating hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-[10%] text-5xl opacity-25 animate-pulse" style={{ animation: 'float 6s ease-in-out infinite' }}>💕</div>
          <div className="absolute top-20 right-[15%] text-4xl opacity-20" style={{ animation: 'float 7s ease-in-out infinite 1s' }}>💗</div>
          <div className="absolute bottom-32 left-[20%] text-6xl opacity-30" style={{ animation: 'float 8s ease-in-out infinite 2s' }}>💖</div>
          <div className="absolute top-1/3 right-[10%] text-4xl opacity-25" style={{ animation: 'float 7s ease-in-out infinite 3s' }}>💝</div>
          <div className="absolute bottom-20 right-[25%] text-5xl opacity-20" style={{ animation: 'float 9s ease-in-out infinite 1.5s' }}>💓</div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl px-4 md:px-6">
          {/* Main Content Card */}
          <div className="relative w-full">
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-16 md:px-16 md:py-24 lg:px-20 lg:py-32">
              
              {/* Decorative header with large heart */}
              <div className="flex justify-center items-center gap-6 mb-16 md:mb-20 animate-fade-in">
                <div className="w-20 md:w-32 lg:w-40 h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-pink-400 opacity-60"></div>
                <div className="text-6xl md:text-7xl lg:text-8xl animate-pulse" style={{ filter: 'drop-shadow(0 4px 6px rgba(232, 76, 136, 0.3))' }}></div>
                <div className="w-20 md:w-32 lg:w-40 h-0.5 bg-gradient-to-l from-transparent via-pink-400 to-pink-400 opacity-60"></div>
              </div>
              
              {/* Main Question with stunning typography */}
              <div className="mb-16 md:mb-20 animate-scale-in">
                <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-6 md:mb-8 animate-slide-up" style={{ 
                  color: '#C9A0DC', 
                  textShadow: '2px 2px 8px rgba(201, 160, 220, 0.4)',
                  fontWeight: '600'
                }}>
                  Will you be my
                </h2>
                <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif italic animate-scale-in" style={{ 
                  fontFamily: 'var(--font-cursive), cursive', 
                  color: '#E84C88', 
                  textShadow: '3px 3px 12px rgba(232, 76, 136, 0.4)',
                  fontWeight: 'bold',
                  lineHeight: '1.1'
                }}>
                  Valentine?
                </h1>
              </div>
              
              {/* Sweet romantic message */}
              <p className="text-xl md:text-2xl lg:text-3xl font-serif italic mb-16 md:mb-20 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ 
                color: '#000000',
                textShadow: '1px 1px 3px rgba(139, 123, 154, 0.2)'
              }}>
                I'd love to spend this special day with you ♡
              </p>
              
              {/* Enhanced "No" rejection message */}
              {noClickCount >= 5 && (
                <div className="mb-16 md:mb-20 animate-scale-in">
                  <div className="bg-gradient-to-br from-pink-100 to-pink-200 border-4 border-pink-300 rounded-3xl px-8 py-6 inline-block shadow-xl" style={{
                    boxShadow: '0 8px 24px rgba(232, 76, 136, 0.3)'
                  }}>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold flex items-center gap-3" style={{ color: '#E84C88' }}>
                      <span className="text-4xl md:text-5xl animate-bounce"></span>
                      No No No, that will not happen!
                      <span className="text-4xl md:text-5xl animate-bounce"></span>
                    </p>
                  </div>
                </div>
              )}
              
              {/* Modern elegant choice buttons */}
              <div className="flex justify-center gap-8 md:gap-12 lg:gap-20 xl:gap-24 items-center flex-wrap mb-16 md:mb-20">
                {/* Yes Button */}
                <button 
                  type="button"
                  className="flex flex-col items-center group relative transform transition-all duration-300 hover:scale-110"
                  onClick={handleYes}
                >
                  <div className={`relative w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-3xl flex items-center justify-center transition-all duration-300 ${
                    yesChecked 
                      ? 'bg-gradient-to-br from-pink-400 to-pink-500 scale-110 rotate-6' 
                      : 'bg-gradient-to-br from-pink-300 to-pink-400 group-hover:rotate-12 group-hover:shadow-2xl'
                  }`}
                  style={{ 
                    boxShadow: yesChecked 
                      ? '0 12px 40px rgba(232, 76, 136, 0.6), inset 0 2px 8px rgba(255,255,255,0.5)' 
                      : '0 8px 24px rgba(255, 182, 193, 0.5), inset 0 2px 8px rgba(255,255,255,0.5)',
                    border: '4px solid rgba(255, 255, 255, 0.9)'
                  }}
                  >
                    {yesChecked ? (
                      <svg className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white animate-scale-in" fill="none" stroke="currentColor" strokeWidth={4} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-5xl md:text-6xl lg:text-7xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}></span>
                    )}
                  </div>
                  <span className="text-3xl md:text-4xl lg:text-5xl font-serif mt-6 md:mt-7 font-bold transition-all" style={{ 
                    color: yesChecked ? '#E84C88' : '#8B7B9A',
                    textShadow: yesChecked ? '2px 2px 4px rgba(232, 76, 136, 0.3)' : 'none'
                  }}>Yes</span>
                </button>

                {/* No Button - Shrinking */}
                {noClickCount < 5 && (
                  <button 
                    type="button"
                    className="flex flex-col items-center group relative transform transition-all duration-300 hover:scale-110"
                    style={{
                      transform: `scale(${1 - (noClickCount * 0.15)})`,
                      opacity: 1 - (noClickCount * 0.15)
                    }}
                    onClick={handleNoClick}
                  >
                    <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 border-4 border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl flex items-center justify-center transition-all group-hover:border-gray-400 group-hover:shadow-xl group-hover:-rotate-12"
                    style={{ 
                      boxShadow: '0 8px 24px rgba(156, 163, 175, 0.4), inset 0 2px 8px rgba(255,255,255,0.5)',
                      border: '4px solid rgba(156, 163, 175, 0.6)'
                    }}
                    >
                      <span className="text-5xl md:text-6xl lg:text-7xl opacity-50" style={{ filter: 'grayscale(100%)' }}></span>
                    </div>
                    <span className="text-3xl md:text-4xl lg:text-5xl font-serif mt-5 font-bold" style={{ color: '#8B7B9A' }}>No</span>
                  </button>
                )}
                
                {/* Of Course Button */}
                <button 
                  type="button"
                  className="flex flex-col items-center group relative transform transition-all duration-300 hover:scale-110"
                  onClick={handleOfCourse}
                >
                  <div className={`relative w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-3xl flex items-center justify-center transition-all duration-300 ${
                    ofCourseChecked 
                      ? 'bg-gradient-to-br from-pink-400 to-pink-500 scale-110 -rotate-6' 
                      : 'bg-gradient-to-br from-pink-300 to-pink-400 group-hover:-rotate-12 group-hover:shadow-2xl'
                  }`}
                  style={{ 
                    boxShadow: ofCourseChecked 
                      ? '0 12px 40px rgba(232, 76, 136, 0.6), inset 0 2px 8px rgba(255,255,255,0.5)' 
                      : '0 8px 24px rgba(255, 182, 193, 0.5), inset 0 2px 8px rgba(255,255,255,0.5)',
                    border: '4px solid rgba(255, 255, 255, 0.9)'
                  }}
                  >
                    {ofCourseChecked ? (
                      <svg className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white animate-scale-in" fill="none" stroke="currentColor" strokeWidth={4} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="text-5xl md:text-6xl lg:text-7xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}></span>
                    )}
                  </div>
                  <span className="text-3xl md:text-4xl lg:text-5xl font-serif mt-6 md:mt-7 font-bold transition-all" style={{ 
                    color: ofCourseChecked ? '#E84C88' : '#8B7B9A',
                    textShadow: ofCourseChecked ? '2px 2px 4px rgba(232, 76, 136, 0.3)' : 'none'
                  }}>Of Course</span>
                </button>
              </div>
              
              {/* Decorative footer with flowers */}
              <div className="flex justify-center items-center gap-5 mt-12 md:mt-16 animate-fade-in">
                <div className="text-4xl md:text-5xl text-pink-400 animate-pulse">✿</div>
                <div className="w-48 md:w-64 lg:w-80 h-0.5 bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-60"></div>
                <div className="text-4xl md:text-5xl text-pink-400 animate-pulse">✿</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg); 
          }
          33% { 
            transform: translateY(-30px) translateX(10px) rotate(5deg); 
          }
          66% { 
            transform: translateY(-15px) translateX(-10px) rotate(-5deg); 
          }
        }
      `}</style>
    </PageTransition>
  )
}
