import Link from "next/link";
import {
  UserPlus,
  ArrowLeft,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6">

      <div className="w-full max-w-xl rounded-[32px] bg-white p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.20)]">

        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">

          <UserPlus
            size={48}
            className="text-emerald-600"
          />

        </div>

        {/* Error Code */}

        <h1 className="mt-8 text-6xl font-black text-slate-900">
          404
        </h1>

        {/* Heading */}

        <h2 className="mt-4 text-4xl font-black text-slate-900">
          Registration Page Not Found
        </h2>

        {/* Description */}

        <p className="mt-5 leading-8 text-slate-500">
          The registration page you're looking for doesn't exist or has
          been moved. Please return to the homepage or sign in if you
          already have an account.
        </p>

        {/* Buttons */}

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <Link
            href="/"
            className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
          >
            Back Home
          </Link>

          <Link
            href="/login"
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-300 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
          >
            <ArrowLeft size={18} />

            Sign In

          </Link>

        </div>

      </div>

    </main>
  );
}