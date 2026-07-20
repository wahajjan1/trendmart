"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

export default function BestSellerCard({ product }) {
  return (
    <motion.article
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
    >
      {/* Product Image */}

      <div className="relative overflow-hidden bg-slate-50">

        {/* Badge */}

        <div className="absolute left-5 top-5 z-20 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md">

          {product.badge}

        </div>

        {/* Wishlist */}

        <button className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-all duration-300 hover:bg-emerald-600 hover:text-white hover:shadow-lg">

          <Heart size={18} />

        </button>

        {/* Product Image */}

        <div className="flex h-[280px] items-center justify-center p-8">

          <Image
            src={product.image}
            alt={product.title}
            width={220}
            height={220}
            className="object-contain transition-transform duration-700 group-hover:scale-105"
          />

        </div>

      </div>

      {/* Content */}

      <div className="space-y-5 p-7">

        {/* Category */}

        <p className="text-xs font-semibold uppercase tracking-[2px] text-emerald-600">

          {product.category}

        </p>

        {/* Title */}

        <h3 className="min-h-[58px] text-[22px] font-bold leading-7 text-slate-900 transition-colors duration-300 group-hover:text-emerald-600">

          {product.title}

        </h3>

        {/* Rating */}

        <div className="flex items-center gap-2">

          <div className="flex items-center gap-1">

            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={15}
                className="fill-amber-400 text-amber-400"
              />
            ))}

          </div>

          <span className="text-sm font-semibold text-slate-700">

            {product.rating}

          </span>

          <span className="text-sm text-slate-400">

            ({product.reviews})

          </span>

        </div>

        {/* Price */}

        <div className="flex items-end gap-3">

          <span className="text-3xl font-black text-slate-900">

            ${product.price}

          </span>

          <span className="pb-1 text-lg text-slate-400 line-through">

            ${product.oldPrice}

          </span>

        </div>

        {/* Divider */}

        <div className="h-px bg-slate-200" />

        {/* Footer */}

        <div className="flex items-center gap-3">

          <button className="group/cart flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white font-semibold text-slate-900 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-lg">

            <ShoppingCart
              size={18}
              className="transition-transform duration-300 group-hover/cart:-translate-x-1"
            />

            <span className="transition-transform duration-300 group-hover/cart:translate-x-1">

              Add to Cart

            </span>

          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-lg">

            <Heart size={18} />

          </button>

        </div>

      </div>

    </motion.article>
  );
}