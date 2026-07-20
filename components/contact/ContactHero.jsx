"use client";

import Link from "next/link";
import { Mail, ChevronRight } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 py-24">

      {/* Background Blur */}

      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Breadcrumb */}

        <div className="mb-6 flex items-center gap-2 text-sm text-slate-300">

          <Link
            href="/"
            className="hover:text-emerald-400"
          >
            Home
          </Link>

          <ChevronRight size={16} />

          <span className="text-emerald-400">
            Contact
          </span>

        </div>

        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">

          <div>

            <h1 className="text-5xl font-black text-white lg:text-6xl">
              Contact Us
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              We'd love to hear from you. Whether you have a question,
              feedback, or need assistance, our team is here to help.
            </p>

          </div>

          {/* Icon */}

          <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-xl">

            <Mail
              size={52}
              className="text-emerald-400"
            />

          </div>

        </div>

      </div>

    </section>
  );
}