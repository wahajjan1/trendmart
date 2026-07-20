"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function AuthLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLink,
  footerLabel,
}) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-16 lg:px-8">

        <div className="grid w-full overflow-hidden rounded-[36px] bg-white shadow-[0_25px_80px_rgba(15,23,42,0.25)] lg:grid-cols-2">

          {/* Left Side */}

          <div className="relative hidden overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-cyan-500 p-12 lg:flex lg:flex-col lg:justify-between">

            {/* Background */}

            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative z-10">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-xl">

                <ShoppingBag
                  size={40}
                  className="text-white"
                />

              </div>

              <h1 className="mt-10 text-5xl font-black leading-tight text-white">

                Welcome to
                <br />
                TrendMart

              </h1>

              <p className="mt-6 max-w-md text-lg leading-8 text-white/90">

                Discover premium products, secure checkout,
                and a seamless shopping experience built
                with modern web technologies.

              </p>

            </div>

            <div className="relative z-10">

              <p className="text-white/80">

                Premium E-Commerce Experience

              </p>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex items-center justify-center p-8 sm:p-12">

            <div className="w-full max-w-md">

              <div className="mb-10 text-center">

                <Link
                  href="/"
                  className="text-4xl font-black"
                >
                  <span className="text-slate-900">
                    Trend
                  </span>

                  <span className="text-emerald-600">
                    Mart
                  </span>

                </Link>

                <h2 className="mt-8 text-4xl font-black text-slate-900">

                  {title}

                </h2>

                <p className="mt-3 text-slate-500">

                  {subtitle}

                </p>

              </div>

              {children}

              <div className="mt-10 text-center text-slate-600">

                {footerText}{" "}

                <Link
                  href={footerLink}
                  className="font-bold text-emerald-600 transition hover:text-emerald-700"
                >

                  {footerLabel}

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}