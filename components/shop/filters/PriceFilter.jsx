"use client";

import useShop from "../useShop";

export default function PriceFilter() {
  const {
    priceRange,
    setPriceRange,
    setCurrentPage,
  } = useShop();

  const handlePriceChange = (e) => {
    setPriceRange([0, Number(e.target.value)]);
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Heading */}

      <h3 className="mb-5 text-lg font-bold text-slate-900">
        Price Range
      </h3>

      {/* Slider */}

      <input
        type="range"
        min="0"
        max="5000"
        value={priceRange[1]}
        onChange={handlePriceChange}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-emerald-600"
      />

      {/* Price Values */}

      <div className="mt-5 flex items-center justify-between">

        <div className="flex h-11 w-[110px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
          $0
        </div>

        <span className="text-slate-400">—</span>

        <div className="flex h-11 w-[110px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-emerald-600">
          ${priceRange[1]}
        </div>

      </div>

      {/* Apply Button */}

      <button
        className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-lg"
      >
        Apply Filter
      </button>

    </div>
  );
}