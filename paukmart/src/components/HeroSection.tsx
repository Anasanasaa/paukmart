'use client'
import { ShoppingBasket } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

function HeroSection() {
  const slides = [
    {
      id: 1,
      title: 'Smart Grocery, Smarter Living',
      subtitle:
        'Experience fast, reliable grocery delivery with real-time tracking and seamless checkout.',
      btnText: 'Shop Now',
      img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Fast Delivery. Zero Hassle.',
      subtitle:
        'From daily essentials to fresh picks — delivered right when you need them.',
      btnText: 'Order Now',
      img: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'Shop Anywhere. Anytime.',
      subtitle:
        'Manage orders, track deliveries, and pay securely from any device.',
      btnText: 'Get Started',
      img: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-[95%] mx-auto mt-32 rounded-3xl overflow-hidden bg-linear-to-br from-slate-900 via-sky-900 to-slate-900 shadow-2xl">
      {/* MAIN GRID */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-16 py-14 md:py-0 min-h-[80vh]">
        {/* TEXT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 text-white max-w-xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              {slides[current].title}
            </h1>

            <p className="text-lg text-slate-200">
              {slides[current].subtitle}
            </p>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="
                mt-4 inline-flex items-center gap-2
                bg-amber-400 hover:bg-amber-500
                text-black font-semibold
                px-8 py-3 rounded-full
                shadow-lg transition
                w-fit
              "
            >
              <ShoppingBasket className="w-5 h-5" />
              {slides[current].btnText}
            </motion.button>
          </motion.div>
        </AnimatePresence>

        {/* IMAGE */}
        <div className="relative flex justify-center items-center mt-10 md:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.6 }}
              className="
                relative w-full md:w-[90%]
                h-[28vh] sm:h-[32vh] md:h-[70%]
                rounded-3xl overflow-hidden shadow-xl
              "
            >
              <Image
                src={slides[current].img}
                alt="hero"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all ${
              index === current
                ? 'w-8 bg-amber-400'
                : 'w-3 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSection
