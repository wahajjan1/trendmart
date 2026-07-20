"use client";

import { X } from "lucide-react";

import FilterSidebar from "./FilterSidebar";

export default function MobileFilterDrawer({
  isOpen = false,
  onClose = () => {},
}) {
  return (
    <>
      {/* Overlay */}

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}

      <div
        className={`fixed left-0 top-0 z-50 h-screen w-[340px] max-w-[90%] bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

          <h2 className="text-xl font-bold text-slate-900">

            Filters

          </h2>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 transition-all duration-300 hover:border-emerald-500 hover:text-emerald-600"
          >

            <X size={20} />

          </button>

        </div>

        {/* Content */}

        <div className="h-[calc(100vh-80px)] overflow-y-auto p-6">

          <FilterSidebar />

        </div>

      </div>
    </>
  );
}