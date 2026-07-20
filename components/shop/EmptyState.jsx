"use client";

import { SearchX } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center rounded-[32px] border border-dashed border-slate-300 bg-white px-8 text-center shadow-sm">

      {/* Icon */}

      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">

        <SearchX
          size={46}
          className="text-emerald-600"
        />

      </div>

      {/* Heading */}

      <h2 className="mt-8 text-3xl font-black text-slate-900">

        No Products Found

      </h2>

      {/* Description */}

      <p className="mt-4 max-w-md text-lg leading-8 text-slate-500">

        We couldn't find any products matching your search or selected filters.
        Try adjusting your filters or search again.

      </p>

      {/* Button */}

      <button className="group mt-10 rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-lg">

        <span className="transition-transform duration-300 group-hover:-translate-x-1">

          Clear Filters

        </span>

      </button>

    </div>
  );
}