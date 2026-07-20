"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";

import SearchFilter from "./filters/SearchFilter";
import CategoryFilter from "./filters/CategoryFilter";
import PriceFilter from "./filters/PriceFilter";
import RatingFilter from "./filters/RatingFilter";
import BrandFilter from "./filters/BrandFilter";

export default function FilterSidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_15px_45px_rgba(15,23,42,0.08)]"
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100">

            <SlidersHorizontal
              size={20}
              className="text-emerald-600"
            />

          </div>

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              Filters
            </h2>

            <p className="text-sm text-slate-500">
              Refine your products
            </p>

          </div>

        </div>

        <button className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-600 transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-700">

          Clear All

        </button>

      </div>

      {/* Divider */}

      <div className="my-7 h-px bg-slate-200" />

      {/* Filters */}

      <div className="space-y-8">

        <SearchFilter />

        <CategoryFilter />

        <PriceFilter />

        <RatingFilter />

        <BrandFilter />

      </div>

    </motion.aside>
  );
}