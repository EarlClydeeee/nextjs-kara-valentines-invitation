'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import CountdownPage from './CountdownPage'
import MonthsaryPage from './MonthsaryPage'
import QuestionPage from './QuestionPage'

const CelebrationPoster = dynamic(() => import('./CelebrationPoster'), { ssr: false })

export default function EnvelopePage() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true)
    }
  }

  const handleNext = () => {
    setCurrentPage(prev => prev + 1)
  }

  // Page 0: Envelope
  if (currentPage === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-50 via-white to-pink-100">
        <div className="max-w-3xl w-full">
          {!isOpen && (
            <div className="relative right-43 bottom-10 mb-12 animate-fade-in flex justify-end items-center">
              <h1 className="text-3xl md:text-5xl font-serif text-gray-800 mb-2 text-right">
                To my dear, Kara Eiren
              </h1>
            </div>
          )}

          <div 
            className={`relative w-full max-w-2xl mx-auto ${!isOpen ? 'cursor-pointer' : ''}`}
            style={{ 
              aspectRatio: '1.6/1',
              perspective: '1200px',
              perspectiveOrigin: '50% 50%'
            }}
            onClick={!isOpen ? handleEnvelopeClick : undefined}
          >
            {/* Letter with Continue button - Paper texture */}
            <div 
              className={`absolute bg-white rounded-lg shadow-2xl flex items-center justify-center p-8 md:p-12 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                inset: isOpen ? '0' : '10%',
                transform: isOpen ? 'translateY(-80%) scale(1.05)' : 'translateY(20%) scale(0.9)',
                transformOrigin: 'center center',
                pointerEvents: isOpen ? 'auto' : 'none',
                visibility: isOpen ? 'visible' : 'hidden',
                zIndex: isOpen ? 50 : 0,
                transition: 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transitionDelay: isOpen ? '0.3s' : '0s',
                background: 'linear-gradient(to bottom, #fffef9 0%, #fffcf5 100%)',
                backgroundImage: `
                  linear-gradient(to bottom, #fffef9 0%, #fffcf5 100%),
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 31px,
                    rgba(200, 200, 200, 0.08) 31px,
                    rgba(200, 200, 200, 0.08) 32px
                  )
                `,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(139, 69, 19, 0.1)',
              }}
            >
              {isOpen && (
                <div className="text-center animate-fade-in w-full">
                  <h2 className="text-2xl md:text-4xl font-serif text-gray-800 mb-6">
                    Dear my Love,
                  </h2>
                  <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                    <br></br>
                    I have something special I'd like to share with you. <br />
                    Please cooperate, wag mag-si-si-sigaw...
                  </p>
                  <button
                    type="button"
                    className="relative top-8 text-xl md:text-2xl lg:text-3xl font-serif hover:scale-105 transition-all"
                    style={{ color: '#E84C88' }}
                    onClick={handleNext}
                  >
                    Continue
                  </button>
                </div>
              )}
            </div>

            {/* Envelope Back */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 rounded-lg"
              style={{ 
                zIndex: 5,
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Envelope texture/pattern */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-pink-600" 
                     style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-pink-600" 
                     style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
              </div>
              
              {/* Envelope opening shadow */}
              <div 
                className="absolute top-0 left-0 right-0 pointer-events-none"
                style={{
                  height: '50%',
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 100%)',
                  opacity: isOpen ? 1 : 0,
                  transition: 'opacity 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                }}
              />
            </div>

            {/* Envelope Flap */}
            <div 
              className="absolute top-0 left-0 right-0"
              style={{ 
                height: '50%', 
                zIndex: 10,
                transformStyle: 'preserve-3d',
                transformOrigin: 'top center',
                transform: isOpen ? 'rotateX(-120deg)' : 'rotateX(0deg)',
                transition: 'transform 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
              }}
            >
              <div 
                className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-500"
                style={{ 
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  boxShadow: isOpen 
                    ? '0 25px 50px rgba(0, 0, 0, 0.3), 0 10px 20px rgba(0, 0, 0, 0.2)' 
                    : '0 10px 25px rgba(0, 0, 0, 0.2)',
                  transition: 'box-shadow 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                  filter: isOpen ? 'brightness(0.95)' : 'brightness(1)',
                  backfaceVisibility: 'visible',
                }}
              >
                {/* Paper crease effect */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: isOpen 
                      ? 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.1) 100%)'
                      : 'transparent',
                    transition: 'background 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  }}
                />
                
                {/* Heart seal */}
                {!isOpen && (
                  <div 
                    className="absolute pointer-events-none" 
                    style={{ top: '50%', left: '50%', transform: 'translate(-50%, 20%)' }}
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full shadow-xl flex items-center justify-center border-4 border-yellow-300 animate-pulse">
                      <svg className="w-10 h-10 md:w-12 md:h-12 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Dynamic shadow underneath the lifting flap */}
              <div 
                className="absolute top-0 left-0 right-0 pointer-events-none"
                style={{
                  height: '100%',
                  opacity: isOpen ? 0.4 : 0,
                  transition: 'opacity 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.3) 0%, transparent 70%)',
                  transform: 'translateZ(-1px)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                }}
              />
            </div>
          </div>

          {!isOpen && (
            <div className="relative right-10 top-10 text-center mt-12 animate-bounce flex justify-center items-center">
              <p className="text-2xl md:text-3xl font-serif text-gray-600 text-center">
                Click to open!
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Page 1: Countdown
  if (currentPage === 1) {
    return <CountdownPage onNext={handleNext} />
  }

  // Page 2: Monthsary
  if (currentPage === 2) {
    return <MonthsaryPage onNext={handleNext} />
  }

  // Page 3: Question
  if (currentPage === 3) {
    return <QuestionPage onYes={handleNext} />
  }

  // Page 4: Celebration Poster
  return <CelebrationPoster />
}
