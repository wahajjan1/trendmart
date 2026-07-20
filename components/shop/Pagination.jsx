"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  return (
    <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-10 sm:flex-row">

      {/* Results */}

      <p className="text-sm font-medium text-slate-500">
        Showing <span className="font-semibold text-slate-900">1–12</span> of{" "}
        <span className="font-semibold text-emerald-600">120</span> products
      </p>

      {/* Pagination */}

      <div className="flex items-center gap-2">

        {/* Previous */}

        <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:border-emerald-500 hover:text-emerald-600">

          <ChevronLeft size={18} />

        </button>

        {/* Pages */}

        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 ${
              page === 1
                ? "bg-emerald-600 text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-600"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next */}

        <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:border-emerald-500 hover:text-emerald-600">

          <ChevronRight size={18} />

        </button>

      </div>

    </div>
  );
}