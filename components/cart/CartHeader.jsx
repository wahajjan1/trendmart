"use client";

import Link from "next/link";
import { ChevronRight, ShoppingCart } from "lucide-react";

export default function CartHeader() {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 px-8 py-14 shadow-xl">

      {/* Background Blur */}

      <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Content */}

      <div className="relative z-10">

        {/* Breadcrumb */}

        <div className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-300">

          <Link
            href="/"
            className="transition hover:text-emerald-400"
          >
            Home
          </Link>

          <ChevronRight size={16} />

          <Link
            href="/shop"
            className="transition hover:text-emerald-400"
          >
            Shop
          </Link>

          <ChevronRight size={16} />

          <span className="text-emerald-400">
            Cart
          </span>

        </div>

        {/* Heading */}

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-4xl font-black text-white lg:text-5xl">
              Shopping Cart
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Review your selected products, update quantities,
              and proceed securely to checkout.
            </p>

          </div>

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-md">

            <ShoppingCart
              size={38}
              className="text-emerald-400"
            />

          </div>

        </div>

      </div>

    </section>
  );
}