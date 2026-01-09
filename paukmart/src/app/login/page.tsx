'use client'

import {
  EyeIcon,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  Sparkles,
} from 'lucide-react'
import React, { FormEvent, useState } from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import googleImage from '@/assets/google.png'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signIn('credentials', { email, password })
      setLoading(false)
    } catch (err) {
      console.log(err)
      setLoading(false)
    }
  }

  const valid = email !== '' && password !== ''

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-[#020617] via-[#020617] to-[#0f172a] px-6">

      {/* 🌌 Ambient glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-sky-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-indigo-500/20 blur-[140px]" />

      {/* ✨ floating particles */}
      {[...Array(12)].map((_, i) => (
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

      {/* 🧊 Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-12 shadow-[0_40px_140px_-20px_rgba(56,189,248,0.45)]"
      >

        {/* ✨ Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -120 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 10 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-indigo-500 shadow-xl"
        >
          <Sparkles className="h-10 w-10 text-white" />
        </motion.div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold tracking-tight text-white text-center">
          Welcome Back
        </h1>
        <p className="mt-2 text-sm text-slate-300 text-center">
          Login to continue shopping on <span className="text-sky-400 font-semibold">PaukMart</span>
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-11 py-3 text-sm text-white placeholder:text-slate-400 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-sky-400"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-11 py-3 text-sm text-white placeholder:text-slate-400 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-sky-400"
            />
            {showPassword ? (
              <EyeOff
                className="absolute right-4 top-3.5 h-5 w-5 text-slate-400 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <EyeIcon
                className="absolute right-4 top-3.5 h-5 w-5 text-slate-400 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: valid ? 1.04 : 1 }}
            whileTap={{ scale: 0.96 }}
            disabled={!valid || loading}
            className={`w-full rounded-full py-3 font-semibold transition-all ${
              valid
                ? 'bg-linear-to-r from-sky-400 to-indigo-500 text-white shadow-xl'
                : 'bg-white/10 text-slate-400 cursor-not-allowed'
            }`}
          >
            {loading ? <Loader2 className="mx-auto h-5 w-5 animate-spin" /> : 'Login'}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-white/10" />
            OR
            <span className="h-px flex-1 bg-white/10" />
          </div>

          {/* Google */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/10 py-3 text-sm font-medium text-white hover:bg-white/20 transition"
          >
            <Image src={googleImage} width={20} height={20} alt="google" />
            Continue with Google
          </motion.div>
        </form>

        {/* Footer */}
        <p
          onClick={() => router.push('/register')}
          className="mt-6 cursor-pointer text-center text-sm text-slate-400 hover:text-sky-400 transition"
        >
          Don’t have an account? <span className="font-semibold">Create one</span>
        </p>
      </motion.div>
    </div>
  )
}

export default Login
