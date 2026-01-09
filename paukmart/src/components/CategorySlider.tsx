'use client'

import {
  Apple,
  Baby,
  Box,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Cookie,
  Flame,
  Heart,
  Home,
  Milk,
  Wheat,
} from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

function CategorySlider() {
  const categories = [
    { id: 1, name: 'Fruits & Vegetables', icon: Apple },
    { id: 2, name: 'Dairy & Eggs', icon: Milk },
    { id: 3, name: 'Rice, Atta & Grains', icon: Wheat },
    { id: 4, name: 'Snacks & Biscuits', icon: Cookie },
    { id: 5, name: 'Spices & Masalas', icon: Flame },
    { id: 6, name: 'Beverages & Drinks', icon: Coffee },
    { id: 7, name: 'Personal Care', icon: Heart },
    { id: 8, name: 'Household Essentials', icon: Home },
    { id: 9, name: 'Instant & Packaged Food', icon: Box },
    { id: 10, name: 'Baby & Pet Care', icon: Baby },
  ]

  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(false)

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -300 : 300,
      behavior: 'smooth',
    })
  }

  const checkScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setShowLeft(scrollLeft > 0)
    setShowRight(scrollLeft + clientWidth < scrollWidth - 5)
  }

  useEffect(() => {
    const auto = setInterval(() => {
      if (!scrollRef.current) return
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      if (scrollLeft + clientWidth >= scrollWidth - 5) {
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' })
      }
    }, 2500)
    return () => clearInterval(auto)
  }, [])

  useEffect(() => {
    checkScroll()
    scrollRef.current?.addEventListener('scroll', checkScroll)
    return () =>
      scrollRef.current?.removeEventListener('scroll', checkScroll)
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-[90%] md:w-[80%] mx-auto mt-14 relative"
    >
      {/* TITLE */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-sky-500 text-center mb-8">
        Explore Categories
      </h2>

      {/* LEFT ARROW */}
      {showLeft && (
        <button
          onClick={() => scroll('left')}
          className="
            absolute left-0 top-1/2 -translate-y-1/2 z-10
            w-11 h-11 rounded-full
            bg-white shadow-lg
            hover:bg-sky-50
            flex items-center justify-center
            transition
          "
        >
          <ChevronLeft className="w-6 h-6 text-sky-600" />
        </button>
      )}

      {/* SLIDER */}
      <div
        ref={scrollRef}
        className="
          flex gap-6 overflow-x-auto scroll-smooth
          px-12 pb-4 scrollbar-hide
        "
      >
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -6 }}
              className="
                min-w-40 md:min-w-[190px]
                rounded-2xl
                bg-white/70 backdrop-blur-lg
                border border-slate-200
                shadow-md hover:shadow-xl
                cursor-pointer transition
              "
            >
              <div className="flex flex-col items-center justify-center p-6 gap-3">
                <div
                  className="
                    w-14 h-14 rounded-xl
                    bg-sky-100
                    flex items-center justify-center
                  "
                >
                  <Icon className="w-7 h-7 text-sky-600" />
                </div>
                <p className="text-center font-semibold text-slate-700 text-sm md:text-base">
                  {cat.name}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* RIGHT ARROW */}
      {showRight && (
        <button
          onClick={() => scroll('right')}
          className="
            absolute right-0 top-1/2 -translate-y-1/2 z-10
            w-11 h-11 rounded-full
            bg-white shadow-lg
            hover:bg-sky-50
            flex items-center justify-center
            transition
          "
        >
          <ChevronRight className="w-6 h-6 text-sky-600" />
        </button>
      )}
    </motion.section>
  )
}

export default CategorySlider
