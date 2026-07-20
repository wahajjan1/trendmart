"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend Integration Later
    console.log("Login Submitted");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Email */}

      <div>

        <label className="mb-2 block font-semibold text-slate-700">
          Email Address
        </label>

        <div className="relative">

          <Mail
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="email"
            placeholder="john@example.com"
            required
            className="h-14 w-full rounded-2xl border border-slate-200 pl-14 pr-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

        </div>

      </div>

      {/* Password */}

      <div>

        <label className="mb-2 block font-semibold text-slate-700">
          Password
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            required
            className="h-14 w-full rounded-2xl border border-slate-200 pl-14 pr-14 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>

        </div>

      </div>

      {/* Remember */}

      <div className="flex items-center justify-between">

        <label className="flex items-center gap-2 text-sm text-slate-600">

          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-emerald-600"
          />

          Remember Me

        </label>

        <Link
          href="#"
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          Forgot Password?
        </Link>

      </div>

      {/* Login Button */}

      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
      >

        <LogIn size={20} />

        Sign In

      </button>

      {/* Divider */}

      <div className="relative py-2">

        <div className="absolute inset-0 flex items-center">

          <div className="w-full border-t border-slate-200" />

        </div>

        <div className="relative flex justify-center">

          <span className="bg-white px-4 text-sm text-slate-500">
            OR
          </span>

        </div>

      </div>

      {/* Google */}

      <button
        type="button"
        className="flex h-14 w-full items-center justify-center rounded-2xl border border-slate-300 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
      >
        Continue with Google
      </button>

    </form>
  );
}