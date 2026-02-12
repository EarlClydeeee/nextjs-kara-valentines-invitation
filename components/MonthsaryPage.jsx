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
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-8 font-bold" style={{ fontFamily: 'var(--font-cursive), cursive', color: '#E84C88' }}>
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
                className="relative top-8 text-xl md:text-2xl lg:text-3xl font-serif hover:scale-105 transition-all"
                style={{ color: '#E84C88' }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
