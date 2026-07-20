import Link from "next/link";
import {
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-lg">

        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">

          <ShoppingBag
            size={42}
            className="text-emerald-600"
          />

        </div>

        {/* Error Code */}

        <p className="mt-8 text-6xl font-black text-slate-900">
          404
        </p>

        {/* Heading */}

        <h1 className="mt-4 text-4xl font-black text-slate-900">
          Checkout Not Found
        </h1>

        {/* Description */}

        <p className="mt-4 leading-8 text-slate-500">
          The checkout page you are looking for doesn't exist or has been
          moved. Please return to the shop and continue shopping.
        </p>

        {/* Buttons */}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/shop"
            className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-300 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
          >
            <ArrowLeft size={18} />

            Back Home
          </Link>

        </div>

      </div>

    </main>
  );
}