'use client'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  Building,
  CreditCard,
  CreditCardIcon,
  Home,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  Search,
  Truck,
  User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import axios from 'axios'
import dynamic from 'next/dynamic'

const CheckOutMap = dynamic(() => import('@/components/CheckoutMap'), {
  ssr: false,
})

function Checkout() {
  const router = useRouter()
  const { userData } = useSelector((state: RootState) => state.user)
  const { subTotal, deliveryFee, finalTotal, cartData } = useSelector(
    (state: RootState) => state.cart
  )

  const [address, setAddress] = useState({
    fullName: '',
    mobile: '',
    city: '',
    state: '',
    pincode: '',
    fullAddress: '',
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [searchLoading, setSearchLoading] = useState(false)
  const [position, setPosition] = useState<[number, number] | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod')

  /* ================= LOCATION ================= */
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude])
      })
    }
  }, [])

  useEffect(() => {
    if (userData) {
      setAddress((p) => ({
        ...p,
        fullName: userData.name || '',
        mobile: userData.mobile || '',
      }))
    }
  }, [userData])

  const handleSearchQuery = async () => {
    setSearchLoading(true)
    const { OpenStreetMapProvider } = await import('leaflet-geosearch')
    const provider = new OpenStreetMapProvider()
    const results = await provider.search({ query: searchQuery })
    if (results?.length) {
      setPosition([results[0].y, results[0].x])
    }
    setSearchLoading(false)
  }

  /* ================= ORDER ================= */
  const payload = {
    userId: userData?._id,
    items: cartData.map((item) => ({
      grocery: item._id,
      name: item.name,
      price: item.price,
      unit: item.unit,
      quantity: item.quantity,
      image: item.image,
    })),
    totalAmount: finalTotal,
    address: {
      ...address,
      latitude: position?.[0],
      longitude: position?.[1],
    },
    paymentMethod,
  }

  const handleCod = async () => {
    if (!position) return
    await axios.post('/api/user/order', payload)
    router.push('/user/order-success')
  }

  const handleOnlinePayment = async () => {
    if (!position) return
    const res = await axios.post('/api/user/payment', payload)
    window.location.href = res.data.url
  }

  return (
    <div className="w-[95%] md:w-[80%] mx-auto py-12 relative">
      {/* BACK */}
      <button
        onClick={() => router.push('/user/cart')}
        className="absolute left-0 top-4 flex items-center gap-2 text-sky-500 hover:text-sky-600 font-semibold"
      >
        <ArrowLeft size={18} />
        Back to cart
      </button>

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-extrabold text-slate-800 text-center mb-12"
      >
        Checkout
      </motion.h1>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* ================= ADDRESS ================= */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-xl border p-6"
        >
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2 text-slate-800">
            <MapPin className="text-sky-500" /> Delivery Address
          </h2>

          <div className="space-y-4">
            {[
              { icon: User, key: 'fullName', placeholder: 'Full Name' },
              { icon: Phone, key: 'mobile', placeholder: 'Mobile Number' },
              { icon: Home, key: 'fullAddress', placeholder: 'Full Address' },
            ].map(({ icon: Icon, key, placeholder }) => (
              <div key={key} className="relative">
                <Icon className="input-icon" />
                <input
                  value={(address as any)[key]}
                  placeholder={placeholder}
                  onChange={(e) =>
                    setAddress((p) => ({ ...p, [key]: e.target.value }))
                  }
                  className="input"
                />
              </div>
            ))}

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Building, key: 'city', placeholder: 'City' },
                { icon: Navigation, key: 'state', placeholder: 'State' },
                { icon: Search, key: 'pincode', placeholder: 'Pincode' },
              ].map(({ icon: Icon, key, placeholder }) => (
                <div key={key} className="relative">
                  <Icon className="input-icon" />
                  <input
                    value={(address as any)[key]}
                    placeholder={placeholder}
                    onChange={(e) =>
                      setAddress((p) => ({ ...p, [key]: e.target.value }))
                    }
                    className="input"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or area"
                className="input flex-1"
              />
              <button
                onClick={handleSearchQuery}
                className="px-5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold"
              >
                {searchLoading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  'Search'
                )}
              </button>
            </div>

            <div className="relative h-[300px] rounded-2xl overflow-hidden border mt-6">
              {position && (
                <CheckOutMap position={position} setPosition={setPosition} />
              )}
              <button
                onClick={() =>
                  navigator.geolocation.getCurrentPosition((pos) =>
                    setPosition([pos.coords.latitude, pos.coords.longitude])
                  )
                }
                className="absolute bottom-4 right-4 bg-sky-500 hover:bg-sky-600 p-3 rounded-full text-white shadow-lg"
              >
                <LocateFixed size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* ================= PAYMENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-xl border p-6 h-fit"
        >
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <CreditCard className="text-sky-500" /> Payment Method
          </h2>

          <div className="space-y-4 mb-6">
            {[
              { type: 'online', label: 'Pay Online', icon: CreditCardIcon },
              { type: 'cod', label: 'Cash on Delivery', icon: Truck },
            ].map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => setPaymentMethod(type as any)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border transition ${
                  paymentMethod === type
                    ? 'border-sky-500 bg-sky-50'
                    : 'hover:bg-slate-50'
                }`}
              >
                <Icon className="text-sky-500" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3 border-t pt-4 text-slate-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-amber-500">₹{subTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-semibold text-amber-500">
                ₹{deliveryFee}
              </span>
            </div>
            <div className="flex justify-between text-lg font-extrabold border-t pt-3">
              <span>Total</span>
              <span className="text-amber-500">₹{finalTotal}</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              paymentMethod === 'cod' ? handleCod() : handleOnlinePayment()
            }
            className="
              w-full mt-6 py-3 rounded-full
              bg-linear-to-r from-amber-400 to-amber-500
              hover:from-amber-500 hover:to-amber-600
              text-black font-semibold shadow-lg
            "
          >
            {paymentMethod === 'cod'
              ? 'Place Order'
              : 'Pay & Place Order'}
          </motion.button>
        </motion.div>
      </div>

      {/* INPUT STYLES */}
      <style jsx>{`
        .input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.6rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        .input-icon {
          position: absolute;
          left: 0.8rem;
          top: 50%;
          transform: translateY(-50%);
          width: 1rem;
          height: 1rem;
          color: #0ea5e9;
        }
      `}</style>
    </div>
  )
}

export default Checkout
