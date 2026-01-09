'use client'
import React from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Package, Sparkles } from 'lucide-react'
import Link from 'next/link'

function OrderSuccess() {
  return (
    <div className="relative flex items-center justify-center min-h-[85vh] overflow-hidden bg-linear-to-br from-[#0f172a] via-[#020617] to-[#020617] px-6 text-center">

      {/* ✨ Ambient Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-indigo-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-sky-400/10 blur-[120px] rounded-full" />

      {/* 🌟 Floating particles */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-sky-300/60"
          initial={{ opacity: 0, y: 40 }}
          animate={{
            opacity: [0, 1, 0],
            y: [-30, -160],
            x: Math.random() * 120 - 60,
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '10%',
          }}
        />
      ))}

      {/* 🎉 Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-12 shadow-[0_30px_120px_-20px_rgba(56,189,248,0.35)]"
      >

        {/* ✔ Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -120 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 10 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-indigo-500 shadow-lg"
        >
          <Sparkles className="h-12 w-12 text-white" />
        </motion.div>

        {/* 🎯 Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold tracking-tight text-white md:text-4xl"
        >
          Order Confirmed 🎉
        </motion.h1>

        {/* 📝 Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base"
        >
          Your order has been successfully placed and is now being processed.
          You can track real-time updates inside your{' '}
          <span className="font-semibold text-sky-400">My Orders</span>.
        </motion.p>

        {/* 📦 Floating Package */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-8 flex justify-center"
        >
          <Package className="h-20 w-20 text-sky-400 drop-shadow-xl" />
        </motion.div>

        {/* 🚀 CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10"
        >
          <Link href="/user/my-orders">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-sky-400 to-indigo-500 px-8 py-3 text-base font-semibold text-white shadow-xl transition-all"
            >
              <span className="absolute inset-0 bg-white/10 opacity-0 transition group-hover:opacity-100" />
              Go to My Orders
              <ArrowRight className="transition group-hover:translate-x-1" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default OrderSuccess
