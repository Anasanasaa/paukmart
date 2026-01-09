'use client'

import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBasket,
  Trash2,
} from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useSelector, useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '@/redux/store'
import Image from 'next/image'
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '@/redux/cartSlice'
import { useRouter } from 'next/navigation'

function CartPage() {
  const { cartData, subTotal, finalTotal, deliveryFee } = useSelector(
    (state: RootState) => state.cart
  )
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  return (
    <div className="w-[95%] sm:w-[90%] md:w-[80%] mx-auto mt-10 mb-24 relative">
      {/* BACK */}
      <Link
        href="/"
        className="absolute -top-4 left-0 flex items-center gap-2 text-sky-400 hover:text-sky-500 transition"
      >
        <ArrowLeft size={20} />
        <span className="hidden sm:inline">Back to home</span>
      </Link>

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-extrabold text-slate-800 text-center mb-12"
      >
        🛒 Your Shopping Cart
      </motion.h2>

      {/* EMPTY CART */}
      {cartData.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24 bg-white rounded-3xl shadow-lg border"
        >
          <ShoppingBasket className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 text-lg mb-6">
            Your cart is empty. Start shopping now!
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-full bg-amber-400 hover:bg-amber-500 text-black font-semibold transition"
          >
            Continue Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* CART ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="
                    flex flex-col sm:flex-row items-center
                    bg-white rounded-3xl p-5
                    shadow-md hover:shadow-xl
                    border border-slate-100
                    transition
                  "
                >
                  {/* IMAGE */}
                  <div className="relative w-28 h-28 rounded-2xl bg-slate-50 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-3"
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-1 mt-4 sm:mt-0 sm:ml-5 text-center sm:text-left">
                    <h3 className="font-semibold text-slate-800 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500">{item.unit}</p>
                    <p className="mt-1 font-bold text-amber-500">
                      ₹{Number(item.price) * item.quantity}
                    </p>
                  </div>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full mt-4 sm:mt-0">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item._id))}
                      className="p-1.5 rounded-full bg-white border hover:bg-green-50"
                    >
                      <Minus size={14} className="text-green-600" />
                    </button>
                    <span className="w-6 text-center font-semibold text-slate-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => dispatch(increaseQuantity(item._id))}
                      className="p-1.5 rounded-full bg-white border hover:bg-green-50"
                    >
                      <Plus size={14} className="text-green-600" />
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="mt-4 sm:mt-0 sm:ml-4 text-red-500 hover:text-red-600 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="
              bg-white rounded-3xl p-6
              shadow-xl border border-slate-100
              sticky top-24 h-fit
            "
          >
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 text-slate-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-amber-500">
                  ₹{subTotal}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-amber-500">
                  ₹{deliveryFee}
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-lg font-extrabold">
                <span>Final Total</span>
                <span className="text-amber-500">₹{finalTotal}</span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => router.push('/user/checkout')}
              className="
                w-full mt-8 py-3 rounded-full
                bg-linear-to-r from-sky-500 to-sky-600
                hover:from-sky-600 hover:to-sky-700
                text-white font-semibold
                shadow-lg transition
              "
            >
              Proceed to Checkout
            </motion.button>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default CartPage
