'use client'

import Image from 'next/image'
import PageTransition from './PageTransition'

export default function MonthsaryPage({ onNext }) {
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
            <Image
              src="/LetterPaper.png"
              alt="Paper"
              width={1400}
              height={1600}
              className="w-full h-auto shadow-2xl"
            />
            <div className="right-20 bottom-18 absolute inset-0 flex flex-col items-center justify-center px-8 py-10 md:px-12 md:py-16 lg:px-16 lg:py-20">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-8 font-bold" style={{ fontFamily: 'Brush Script MT, cursive', color: '#E84C88' }}>
                Happy Monthsary
              </h2>
              
              <div className="max-w-md px-2">
                <p className="text-lg md:text-xl lg:text-2xl leading-relaxed font-serif mb-6" style={{ color: '#000000' }}>
                  In a span of 3 days, it marks another beautiful month of our journey together
                </p>
                
                <p className="text-base md:text-lg lg:text-xl leading-relaxed font-serif italic mb-8" style={{ color: '#000000' }}>
                  Every moment with you has been a treasure, and I want to celebrate this special milestone in a memorable way. Thank you for being there sa mga ups and downs ko. I love you so much. Sana hindi ka magsawa sa'kin pls.
                </p>
              </div>
              
              <button
                onClick={onNext}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-300 to-pink-400 text-white px-10 py-3 md:px-12 md:py-4 rounded-full text-lg md:text-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-pink-200 focus:outline-none focus:ring-4 focus:ring-pink-300 active:scale-95"
                aria-label="Continue to next step"
              >
                <span>Continue</span>
                <svg
                  className="w-6 h-6 animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 17l5-5m0 0l-5-5m5 5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
