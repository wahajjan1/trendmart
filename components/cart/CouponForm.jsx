"use client";

import { Tag } from "lucide-react";

export default function CouponForm() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100">

          <Tag
            size={20}
            className="text-emerald-600"
          />

        </div>

        <div>

          <h3 className="text-xl font-bold text-slate-900">
            Coupon Code
          </h3>

          <p className="text-sm text-slate-500">
            Enter your discount code.
          </p>

        </div>

      </div>

      <div className="flex flex-col gap-4 sm:flex-row">

        <input
          type="text"
          placeholder="Enter coupon code"
          className="h-14 flex-1 rounded-2xl border border-slate-200 px-5 outline-none transition focus:border-emerald-500"
        />

        <button className="h-14 rounded-2xl bg-emerald-600 px-8 font-semibold text-white transition hover:bg-emerald-700">
          Apply
        </button>

      </div>

    </div>
  );
}