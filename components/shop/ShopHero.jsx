"use client";

import { motion } from "framer-motion";
import {
  Search,
  ChevronRight,
  ShoppingBag,
  ShieldCheck,
  Truck,
} from "lucide-react";

import useShop from "./useShop";

export default function ShopHero() {
  const { search, setSearch } = useShop();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">

      {/* Background Effects */}

      <div className="absolute -left-32 -top-20 h-80 w-80 rounded-full bg-emerald-500/15 blur-[150px]" />

      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-[150px]" />

      <div className="absolute bottom-0 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >

          {/* Breadcrumb */}

          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">

            <span>Home</span>

            <ChevronRight size={16} />

            <span className="text-emerald-400">
              Shop
            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-6 text-5xl font-black leading-[1.08] text-white lg:text-6xl">

            Discover Premium

            <span className="mt-2 block text-emerald-400">
              Products
            </span>

          </h1>

          {/* Description */}

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">

            Explore our premium collection of fashion, electronics and
            lifestyle essentials designed to deliver quality, innovation
            and an exceptional shopping experience.

          </p>

          {/* Search */}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <div className="relative flex-1">

              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="h-14 w-full rounded-full border border-white/10 bg-white px-14 text-slate-800 shadow-lg outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/30"
              />

            </div>

            <button className="flex h-14 min-w-[180px] items-center justify-center gap-3 rounded-full bg-emerald-500 px-8 font-semibold text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-[0_15px_40px_rgba(16,185,129,0.35)]">

              <Search size={18} />

              Search

            </button>

          </div>

          {/* Stats */}

          <div className="mt-10 flex flex-wrap gap-4">

            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-md">

              <ShoppingBag
                size={18}
                className="text-emerald-400"
              />

              <span className="font-semibold text-white">
                120+ Products
              </span>

            </div>

            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-md">

              <Truck
                size={18}
                className="text-emerald-400"
              />

              <span className="font-semibold text-white">
                Free Shipping
              </span>

            </div>

            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-md">

              <ShieldCheck
                size={18}
                className="text-emerald-400"
              />

              <span className="font-semibold text-white">
                Secure Payment
              </span>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}