"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function ProductBreadcrumb({ product }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm">

      <Link
        href="/"
        className="flex items-center gap-2 text-slate-500 transition hover:text-emerald-600"
      >
        <Home size={16} />
        Home
      </Link>

      <ChevronRight
        size={16}
        className="text-slate-400"
      />

      <Link
        href="/shop"
        className="text-slate-500 transition hover:text-emerald-600"
      >
        Shop
      </Link>

      <ChevronRight
        size={16}
        className="text-slate-400"
      />

      <span className="font-semibold text-emerald-600">
        {product.title}
      </span>

    </nav>
  );
}