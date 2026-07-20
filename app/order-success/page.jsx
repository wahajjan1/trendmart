import Link from "next/link";
import {
  CheckCircle2,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="w-full max-w-2xl rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

        {/* Success Icon */}

        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-emerald-100">

          <CheckCircle2
            size={56}
            className="text-emerald-600"
          />

        </div>

        {/* Heading */}

        <h1 className="mt-8 text-5xl font-black text-slate-900">
          Order Placed Successfully!
        </h1>

        {/* Description */}

        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-500">
          Thank you for shopping with TrendMart.
          Your order has been placed successfully and is now being processed.
          You will receive an email confirmation shortly.
        </p>

        {/* Order Info */}

        <div className="mt-10 rounded-3xl bg-slate-50 p-8">

          <div className="grid gap-6 md:grid-cols-3">

            <div>

              <p className="text-sm text-slate-500">
                Order Number
              </p>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                #TM2026001
              </h3>

            </div>

            <div>

              <p className="text-sm text-slate-500">
                Payment
              </p>

              <h3 className="mt-2 text-xl font-bold text-emerald-600">
                Successful
              </h3>

            </div>

            <div>

              <p className="text-sm text-slate-500">
                Delivery
              </p>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                3 - 5 Days
              </h3>

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/shop"
            className="flex h-14 flex-1 items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
          >

            <ShoppingBag size={20} />

            Continue Shopping

          </Link>

          <Link
            href="/"
            className="flex h-14 flex-1 items-center justify-center gap-3 rounded-2xl border border-slate-300 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
          >

            Back Home

            <ArrowRight size={18} />

          </Link>

        </div>

      </div>

    </main>
  );
}