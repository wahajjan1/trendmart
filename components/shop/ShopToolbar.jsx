"use client";

import {
  SlidersHorizontal,
  ChevronDown,
  Package,
} from "lucide-react";

import useShop from "./useShop";

export default function ShopToolbar() {
  const {
    sortBy,
    setSortBy,
    setCurrentPage,
  } = useShop();

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_15px_45px_rgba(15,23,42,0.06)] lg:flex-row lg:items-center lg:justify-between">

      {/* Left */}

      <div>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100">

            <Package
              size={20}
              className="text-emerald-600"
            />

          </div>

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              Shop Collection
            </h2>

            <p className="mt-1 text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                Products
              </span>
            </p>

          </div>

        </div>

      </div>

      {/* Right */}

      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">

        {/* Total Products */}

        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 xl:flex">

          <Package
            size={16}
            className="text-emerald-600"
          />

          Products

        </div>

        {/* Mobile Filters */}

        <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 font-medium text-slate-700 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-600 lg:hidden">

          <SlidersHorizontal size={18} />

          Filters

        </button>

        {/* Sort */}

        <div className="relative">

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            className="h-12 min-w-[230px] appearance-none rounded-xl border border-slate-200 bg-white px-5 pr-12 font-medium text-slate-700 shadow-sm outline-none transition-all duration-300 hover:border-emerald-500 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200"
          >
            <option value="default">Default Sorting</option>
            <option value="newest">Newest</option>
            <option value="rating">Highest Rated</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

        </div>

      </div>

    </div>
  );
}