'use client'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import { IndianRupee, Package, Truck, Users } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'

type propType = {
  earning: {
    today: number
    sevenDays: number
    total: number
  }
  stats: {
    title: string
    value: number
  }[]
  chartData: {
    day: string
    orders: number
  }[]
}

function AdminDashboardClient({ earning, stats, chartData }: propType) {
  const [filter, setFilter] = useState<'today' | 'sevenDays' | 'total'>('total')

  const currentEarning =
    filter === 'today'
      ? earning.today
      : filter === 'sevenDays'
      ? earning.sevenDays
      : earning.total

  const title =
    filter === 'today'
      ? "Today's Earning"
      : filter === 'sevenDays'
      ? 'Last 7 Days Earning'
      : 'Total Earning'

  const icons = [
    <Package key="p" />,
    <Users key="u" />,
    <Truck key="t" />,
    <IndianRupee key="r" />,
  ]

  return (
    <div className="pt-28 w-[92%] xl:w-[85%] mx-auto bg-slate-50/60 min-h-screen rounded-3xl">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
        <motion.h1
  initial={{ opacity: 0, y: 18 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="
    text-3xl md:text-5xl 
    font-extrabold 
    tracking-tight
    bg-linear-to-r from-indigo-400 via-sky-400 to-cyan-400
    bg-clip-text text-transparent
  "
>
  Admin Dashboard
</motion.h1>


        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="
            w-full md:w-auto
            px-4 py-2 rounded-xl
            bg-white border border-gray-200
            shadow-sm
            focus:ring-2 focus:ring-indigo-500
            outline-none
          "
        >
          <option value="total">Total</option>
          <option value="sevenDays">Last 7 Days</option>
          <option value="today">Today</option>
        </select>
      </div>

      {/* EARNING CARD */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="
          mb-12
          rounded-3xl
          bg-linear-to-r from-indigo-500 to-violet-500

          p-8
          text-white
          shadow-xl
        "
      >
        <p className="text-sm opacity-90 mb-2">{title}</p>
        <h2 className="text-4xl font-extrabold tracking-wide">
          ₹ {currentEarning.toLocaleString()}
        </h2>
      </motion.div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="
             
          bg-light divide-white/90 backdrop-blur-sm

              border border-pink-100
              rounded-2xl
              p-6
              shadow-md
              hover:shadow-xl
              hover:-translate-y-1
              transition-all
            "
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
                {icons[i]}
              </div>
              <div>
                <p className="text-sm text-gray-500">{s.title}</p>
                <p className="text-2xl font-bold text-gray-800">
                  {s.value.toLocaleString()}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CHART */}
      <div
        className="
          bg-white
          rounded-3xl
          p-6
          shadow-lg
          border border-gray-100
        "
      >
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Orders Overview (Last 7 Days)
        </h2>

        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" />
            <Tooltip />
            <Bar
              dataKey="orders"
              fill="#6366F1"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AdminDashboardClient
