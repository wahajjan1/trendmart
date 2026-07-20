"use client";

import { Search } from "lucide-react";

import useShop from "../useShop";

export default function SearchFilter() {
  const { search, setSearch } = useShop();

  return (
    <div>

      {/* Heading */}

      <h3 className="mb-4 text-lg font-bold text-slate-900">
        Search Products
      </h3>

      {/* Search Box */}

      <div className="relative">

        <Search
          size={18}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
        />

      </div>

    </div>
  );
}