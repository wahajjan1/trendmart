"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend Integration Later
    console.log("Register Submitted");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Full Name */}

      <div>

        <label className="mb-2 block font-semibold text-slate-700">
          Full Name
        </label>

        <div className="relative">

          <User
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Muhammad Usama"
            required
            className="h-14 w-full rounded-2xl border border-slate-200 pl-14 pr-5 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

        </div>

      </div>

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

      {/* Phone */}

      <div>

        <label className="mb-2 block font-semibold text-slate-700">
          Phone Number
        </label>

        <div className="relative">

          <Phone
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="tel"
            placeholder="+92 300 1234567"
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
            placeholder="Create Password"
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

      {/* Confirm Password */}

      <div>

        <label className="mb-2 block font-semibold text-slate-700">
          Confirm Password
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            placeholder="Confirm Password"
            required
            className="h-14 w-full rounded-2xl border border-slate-200 pl-14 pr-14 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                !showConfirmPassword
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>

        </div>

      </div>

      {/* Terms */}

      <label className="flex items-start gap-3 text-sm text-slate-600">

        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600"
        />

        <span>
          I agree to the{" "}

          <Link
            href="#"
            className="font-semibold text-emerald-600 hover:text-emerald-700"
          >
            Terms & Conditions
          </Link>
        </span>

      </label>

      {/* Register */}

      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
      >

        <UserPlus size={20} />

        Create Account

      </button>

    </form>
  );
}