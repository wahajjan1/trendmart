"use client";

import Link from "next/link";
import {
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

export default function Error({
  error,
  reset,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-xl rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">

          <AlertTriangle
            size={48}
            className="text-red-600"
          />

        </div>

        <h1 className="mt-8 text-4xl font-black text-slate-900">
          Something Went Wrong
        </h1>

        <p className="mt-4 leading-8 text-slate-500">
          We couldn't load the Contact page.
          Please try again.
        </p>

        {error?.message && (
          <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-600">
            {error.message}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <button
            onClick={reset}
            className="flex h-14 flex-1 items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white hover:bg-emerald-700"
          >

            <RotateCcw size={18} />

            Try Again

          </button>

          <Link
            href="/"
            className="flex h-14 flex-1 items-center justify-center rounded-2xl border border-slate-300 font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-600"
          >
            Back Home
          </Link>

        </div>

      </div>

    </main>
  );
}