'use client'
import React from 'react'
import { motion } from "motion/react"
import { ArrowRight, Bike, ShoppingBasket } from 'lucide-react'

type propType = {
  nextStep: (s: number) => void
}

export default function Welcome({ nextStep }: propType) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#38bdf8_0%,transparent_40%),radial-gradient(circle_at_bottom,#22c55e_0%,transparent_40%)] animate-pulse opacity-30"></div>

      {/* Floating Glow Orbs */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-72 h-72 bg-green-500/20 rounded-full blur-3xl top-10 left-10"
      />
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute w-72 h-72 bg-sky-500/20 rounded-full blur-3xl bottom-10 right-10"
      />

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-xl w-full p-10 rounded-[2.5rem] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_0_100px_-20px_rgba(34,197,94,0.5)] text-center"
      >

        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
          className="flex justify-center items-center gap-3"
        >
          <ShoppingBasket className="w-12 h-12 text-sky-400 drop-shadow-lg" />
          <h1 className="text-5xl font-extrabold bg-linear-to-r from-yellow-400 to-sky-400 bg-clip-text text-transparent">
            Paukmart
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-white/80 text-lg leading-relaxed"
        >
          Fresh groceries, organic goodness, and lightning-fast delivery —  
          <span className="text-sky-400 font-semibold"> straight to your home.</span>
        </motion.p>

        {/* Animated Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex justify-center items-center gap-16 mt-12"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <ShoppingBasket className="w-24 h-24 text-sky-400 drop-shadow-xl" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Bike className="w-24 h-24 text-orange-400 drop-shadow-xl" />
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(34,197,94,0.8)" }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          onClick={() => nextStep(2)}
          className="mt-12 inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-linear-to-r from-sky-400 to-emerald-500 text-black font-bold text-lg shadow-xl"
        >
          Start Shopping
          <ArrowRight className="w-6 h-6" />
        </motion.button>

      </motion.div>
    </div>
  )
}
