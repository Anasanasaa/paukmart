'use client'

import React from 'react'
import { motion } from 'motion/react'
import Link from 'next/link'
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  TwitterIcon,
} from 'lucide-react'

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#0d193b] text-gray-300 mt-24"
    >
      {/* MAIN FOOTER */}
      <div className="w-[90%] xl:w-[85%] mx-auto py-16 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold  text-white mb-4 tracking-wide">
            PaukMart
          </h2>
          <p className="text-sm leading-relaxed text-gray-300">
            PaukMart is a modern grocery delivery platform built for speed,
            reliability, and real-time convenience.
          </p>
        </div>

        {/* CUSTOMER */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/cart" className="hover:text-white transition">Cart</Link></li>
            <li><Link href="/my-orders" className="hover:text-white transition">My Orders</Link></li>
            <li><Link href="/profile" className="hover:text-white transition">Profile</Link></li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="#" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="#" className="hover:text-white transition">Careers</Link></li>
            <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-white transition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 text-gray-400" />
              Thanabhawan, Shamli, UP – 247777
            </li>

            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gray-400" />
              +91 9368992781
            </li>

            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gray-400" />
              support@paukmart.com
            </li>
          </ul>

          {/* SOCIAL */}
          <div className="flex gap-4 mt-6">
            <SocialIcon href="https://facebook.com"><Facebook /></SocialIcon>
            <SocialIcon href="https://instagram.com"><Instagram /></SocialIcon>
            <SocialIcon href="https://twitter.com"><TwitterIcon /></SocialIcon>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="py-5 text-center text-sm text-gray-400 bg-black/30">
        © {new Date().getFullYear()} <span className="text-white font-medium">PaukMart</span>.  
        All rights reserved.
      </div>
    </motion.footer>
  )
}

/* SOCIAL BUTTON */
const SocialIcon = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => (
  <Link
    href={href}
    target="_blank"
    className="
      w-9 h-9 rounded-full
      flex items-center justify-center
      bg-blue-900
      hover:bg-yellow-500/20 hover:text-white
      transition-all
    "
  >
    {children}
  </Link>
)

export default Footer
