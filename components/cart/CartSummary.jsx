"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CartSummary({
  subtotal = 0,
  shipping = 0,
  tax = 0,
}) {
  const total = subtotal + shipping + tax;

  return (
    <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

      {/* Heading */}

      <h2 className="text-2xl font-bold text-slate-900">
        Order Summary
      </h2>

      {/* Summary */}

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Subtotal
          </span>

          <span className="font-semibold text-slate-900">
            ${subtotal.toFixed(2)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Shipping
          </span>

          <span className="font-semibold text-slate-900">
            ${shipping.toFixed(2)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Tax
          </span>

          <span className="font-semibold text-slate-900">
            ${tax.toFixed(2)}
          </span>

        </div>

        <div className="border-t border-slate-200 pt-5">

          <div className="flex items-center justify-between">

            <span className="text-xl font-bold text-slate-900">
              Total
            </span>

            <span className="text-3xl font-black text-emerald-600">
              ${total.toFixed(2)}
            </span>

          </div>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-8 space-y-4">

        <Link
          href="/checkout"
          className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.25)]"
        >
          Proceed to Checkout

          <ArrowRight size={18} />
        </Link>

        <Link
          href="/shop"
          className="flex h-14 w-full items-center justify-center rounded-2xl border border-slate-200 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
        >
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}