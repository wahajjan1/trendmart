"use client";

import Link from "next/link";
import { ChevronRight, CreditCard } from "lucide-react";

export default function CheckoutHeader() {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 px-8 py-14 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">

      {/* Background Glow */}

      <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-emerald-500/15 blur-[120px]" />

      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative z-10">

        {/* Breadcrumb */}

        <div className="flex items-center gap-2 text-sm font-medium text-slate-300">

          <Link
            href="/"
            className="transition hover:text-white"
          >
            Home
          </Link>

          <ChevronRight size={16} />

          <Link
            href="/cart"
            className="transition hover:text-white"
          >
            Cart
          </Link>

          <ChevronRight size={16} />

          <span className="text-emerald-400">
            Checkout
          </span>

        </div>

        {/* Heading */}

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h1 className="text-5xl font-black tracking-tight text-white lg:text-6xl">
              Secure Checkout
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Complete your order securely. Review your information,
              choose a payment method, and place your order with confidence.
            </p>

          </div>

          {/* Icon */}

          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl">

            <CreditCard
              size={42}
              className="text-emerald-400"
            />

          </div>

        </div>

      </div>

    </section>
  );
}