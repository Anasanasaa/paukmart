import React from 'react'
import HeroSection from './HeroSection'
import CategorySlider from './CategorySlider'
import connectDb from '@/lib/db'
import Grocery, { IGrocery } from '@/models/grocery.model'
import GroceryItemCard from './GroceryItemCard'

async function UserDashboard({ groceryList }: { groceryList: IGrocery[] }) {
  await connectDb()
  const plainGrocery = JSON.parse(JSON.stringify(groceryList))

  return (
    <>
      {/* HERO */}
      <HeroSection />

      {/* CATEGORY */}
      <CategorySlider />

      {/* PRODUCTS SECTION */}
      <section className="relative mt-20">
        {/* subtle background */}
        <div className="absolute inset-0 bg-linear-to-b from-sky-50/40 to-transparent pointer-events-none" />

        <div className="relative w-[90%] md:w-[80%] mx-auto">
          {/* TITLE */}
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-yellow-500">
              Popular Grocery Items
            </h2>
            <p className="mt-2 text-green-600 text-sm md:text-base">
              Hand-picked essentials loved by our customers
            </p>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {plainGrocery.map((item: any, index: number) => (
              <GroceryItemCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default UserDashboard
