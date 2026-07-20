import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">

      <h2 className="text-4xl font-bold text-slate-900">
        Cart Not Found
      </h2>

      <Link
        href="/shop"
        className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
      >
        Continue Shopping
      </Link>

    </div>
  );
}