"use client";

import { Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";

import QuantitySelector from "./QuantitySelector";
import AddToCartButton from "./AddToCartButton";

export default function ProductInfo({ product }) {
  return (
    <div className="space-y-8">

      {/* Category */}

      <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
        {product.category}
      </span>

      {/* Title */}

      <h1 className="text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
        {product.title}
      </h1>

      {/* Rating */}

      <div className="flex flex-wrap items-center gap-4">

        <div className="flex items-center gap-1">

          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              size={18}
              className="fill-amber-400 text-amber-400"
            />
          ))}

        </div>

        <span className="font-semibold text-slate-700">
          {product.rating}
        </span>

        <span className="text-slate-400">
          ({product.reviews} Reviews)
        </span>

      </div>

      {/* Price */}

      <div className="flex items-end gap-4">

        <span className="text-5xl font-black text-emerald-600">
          ${product.price}
        </span>

        <span className="pb-2 text-2xl text-slate-400 line-through">
          ${product.oldPrice}
        </span>

        <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
          {product.discount}% OFF
        </span>

      </div>

      {/* Description */}

      <p className="leading-8 text-slate-600">
        {product.description}
      </p>

      {/* Stock */}

      <div className="flex items-center gap-3">

        <span className="font-semibold text-slate-700">
          Availability:
        </span>

        <span className="font-bold text-emerald-600">
          In Stock ({product.stock})
        </span>

      </div>

      {/* Brand */}

      <div className="flex items-center gap-3">

        <span className="font-semibold text-slate-700">
          Brand:
        </span>

        <span className="text-slate-600">
          {product.brand}
        </span>

      </div>

      {/* Quantity */}

      <QuantitySelector />

      {/* Buttons */}

      <div className="flex flex-col gap-4 sm:flex-row">

        <AddToCartButton product={product} />

        <button className="h-14 rounded-2xl border-2 border-slate-300 px-8 font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-600">
          Buy Now
        </button>

      </div>

      {/* Features */}

      <div className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-3">

        <div className="flex items-center gap-3">

          <Truck className="text-emerald-600" />

          <div>

            <h4 className="font-bold">
              Free Delivery
            </h4>

            <p className="text-sm text-slate-500">
              Orders over $100
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <ShieldCheck className="text-emerald-600" />

          <div>

            <h4 className="font-bold">
              Secure Payment
            </h4>

            <p className="text-sm text-slate-500">
              100% Protected
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <RotateCcw className="text-emerald-600" />

          <div>

            <h4 className="font-bold">
              Easy Return
            </h4>

            <p className="text-sm text-slate-500">
              30 Days Policy
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}