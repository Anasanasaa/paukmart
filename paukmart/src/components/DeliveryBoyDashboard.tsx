'use client'
import { getSocket } from '@/lib/socket'
import { RootState } from '@/redux/store'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import LiveMap from './LiveMap'
import DeliveryChat from './DeliveryChat'
import { Loader } from 'lucide-react'
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface ILocation {
  latitude: number
  longitude: number
}

function DeliveryBoyDashboard({ earning }: { earning: number }) {
  const [assignments, setAssignments] = useState<any[]>([])
  const { userData } = useSelector((state: RootState) => state.user)
  const [activeOrder, setActiveOrder] = useState<any>(null)
  const [showOtpBox, setShowOtpBox] = useState(false)
  const [otpError, setOtpError] = useState('')
  const [sendOtpLoading, setSendOtpLoading] = useState(false)
  const [verifyOtpLoading, setVerifyOtpLoading] = useState(false)
  const [otp, setOtp] = useState('')
  const [userLocation, setUserLocation] = useState<ILocation | null>(null)
  const [deliveryBoyLocation, setDeliveryBoyLocation] =
    useState<ILocation | null>(null)

  /* ================= FETCH ================= */
  const fetchAssignments = async () => {
    const res = await axios.get('/api/delivery/get-assignments')
    setAssignments(res.data)
  }

  const fetchCurrentOrder = async () => {
    const res = await axios.get('/api/delivery/current-order')
    if (res.data.active) {
      setActiveOrder(res.data.assignment)
      setUserLocation({
        latitude: res.data.assignment.order.address.latitude,
        longitude: res.data.assignment.order.address.longitude,
      })
    }
  }

  /* ================= SOCKET ================= */
  useEffect(() => {
    const socket = getSocket()
    if (!userData?._id) return

    const watcher = navigator.geolocation.watchPosition((pos) => {
      const location = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      }
      setDeliveryBoyLocation(location)
      socket.emit('update-location', {
        userId: userData._id,
        ...location,
      })
    })

    socket.on('new-assignment', (data) =>
      setAssignments((prev) => [...prev, data])
    )

    return () => {
      navigator.geolocation.clearWatch(watcher)
      socket.off('new-assignment')
    }
  }, [userData?._id])

  useEffect(() => {
    fetchCurrentOrder()
    fetchAssignments()
  }, [userData])

  /* ================= OTP ================= */
  const sendOtp = async () => {
    setSendOtpLoading(true)
    await axios.post('/api/delivery/otp/send', {
      orderId: activeOrder.order._id,
    })
    setShowOtpBox(true)
    setSendOtpLoading(false)
  }

  const verifyOtp = async () => {
    setVerifyOtpLoading(true)
    try {
      await axios.post('/api/delivery/otp/verify', {
        orderId: activeOrder.order._id,
        otp,
      })
      setActiveOrder(null)
      window.location.reload()
    } catch {
      setOtpError('OTP verification failed')
    } finally {
      setVerifyOtpLoading(false)
    }
  }

  /* ================= EMPTY STATE ================= */
  if (!activeOrder && assignments.length === 0) {
    const data = [
      {
        name: 'Today',
        earnings: earning,
        deliveries: Math.floor(earning / 40),
      },
    ]

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-6">
          <h2 className="text-2xl font-bold text-slate-800 text-center">
            No Active Deliveries
          </h2>
          <p className="text-slate-500 text-center mb-6">
            Stay online to receive new orders
          </p>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="earnings" fill="#f59e0b" />
              <Bar dataKey="deliveries" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>

          <p className="mt-4 text-xl font-bold text-amber-500 text-center">
            ₹{earning || 0} earned today
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-xl font-semibold"
          >
            Refresh
          </button>
        </div>
      </div>
    )
  }

  /* ================= ACTIVE ORDER ================= */
  if (activeOrder && userLocation && deliveryBoyLocation) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 pt-[120px]">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-bold text-slate-800 mb-1">
            Active Delivery
          </h1>
          <p className="text-slate-500 mb-4">
            Order #{activeOrder.order._id.slice(-6)}
          </p>

          <div className="rounded-3xl overflow-hidden shadow-xl mb-6">
            <LiveMap
              userLocation={userLocation}
              deliveryBoyLocation={deliveryBoyLocation}
            />
          </div>

          <DeliveryChat
            orderId={activeOrder.order._id}
            deliveryBoyId={userData?._id?.toString()!}
          />

          <div className="mt-6 bg-white rounded-3xl shadow-lg p-6">
            {!activeOrder.order.deliveryOtpVerification && !showOtpBox && (
              <button
                onClick={sendOtp}
                className="w-full py-4 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-semibold"
              >
                {sendOtpLoading ? (
                  <Loader className="animate-spin mx-auto" />
                ) : (
                  'Mark as Delivered'
                )}
              </button>
            )}

            {showOtpBox && (
              <div className="mt-4 space-y-3">
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  maxLength={4}
                  className="w-full text-center py-3 rounded-xl border bg-slate-50"
                />

                <button
                  onClick={verifyOtp}
                  className="w-full bg-amber-400 hover:bg-amber-500 py-3 rounded-xl font-semibold"
                >
                  {verifyOtpLoading ? (
                    <Loader className="animate-spin mx-auto" />
                  ) : (
                    'Verify OTP'
                  )}
                </button>

                {otpError && (
                  <p className="text-red-500 text-center">{otpError}</p>
                )}
              </div>
            )}

            {activeOrder.order.deliveryOtpVerification && (
              <div className="text-center font-bold text-sky-600">
                Delivery completed!
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  /* ================= ASSIGNMENTS ================= */
  return (
    <div className="min-h-screen bg-slate-50 p-4 pt-[120px]">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">
          Delivery Assignments
        </h2>

        {assignments.map((a, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl shadow-md p-5 mb-4 border"
          >
            <p className="font-semibold">
              Order #{a.order._id.slice(-6)}
            </p>
            <p className="text-slate-500 text-sm">
              {a.order.address.fullAddress}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  axios.get(
                    `/api/delivery/assignment/${a._id}/accept-assignment`
                  )
                }
                className="flex-1 bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-xl font-semibold"
              >
                Accept
              </button>
              <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-semibold">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DeliveryBoyDashboard
