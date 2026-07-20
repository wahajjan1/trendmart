import Link from "next/link";
import {
  MapPinned,
  ArrowLeft,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-xl rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">

          <MapPinned
            size={48}
            className="text-emerald-600"
          />

        </div>

        <h1 className="mt-8 text-6xl font-black text-slate-900">
          404
        </h1>

        <h2 className="mt-4 text-4xl font-black text-slate-900">
          Contact Page Not Found
        </h2>

        <p className="mt-5 leading-8 text-slate-500">
          The Contact page you're looking for doesn't exist
          or has been moved.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/"
            className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-emerald-600 font-semibold text-white hover:bg-emerald-700"
          >
            Back Home
          </Link>

          <Link
            href="/shop"
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-300 font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-600"
          >

            <ArrowLeft size={18} />

            Continue Shopping

          </Link>

        </div>

      </div>

    </main>
  );
}