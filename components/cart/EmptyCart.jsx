"use client";

import Link from "next/link";
import { ShoppingCart, ArrowRight } from "lucide-react";

export default function EmptyCart() {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">

      {/* Icon */}

      <div className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-100">

        <ShoppingCart
          size={52}
          className="text-emerald-600"
        />

      </div>

      {/* Heading */}

      <h2 className="mt-8 text-4xl font-black text-slate-900">
        Your Cart is Empty
      </h2>

      {/* Description */}

      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-500">
        Looks like you haven't added any products yet.
        Discover our premium collection and start shopping today.
      </p>

      {/* Button */}

      <Link
        href="/shop"
        className="mt-10 flex h-14 items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-8 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
      >
        Continue Shopping

        <ArrowRight size={18} />

      </Link>

    </div>
  );
}