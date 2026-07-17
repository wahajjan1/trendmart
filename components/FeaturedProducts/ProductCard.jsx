"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Eye,
  ShoppingCart,
  Star,
} from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)]"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden bg-slate-50">

        {/* Discount Badge */}
        <div className="absolute left-5 top-5 z-20 rounded-full bg-red-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
          -{product.discount}%
        </div>

        {/* Wishlist */}
        <button className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-emerald-600 hover:text-white">
          <Heart size={18} />
        </button>

        {/* Product Image */}
        <div className="flex h-[300px] items-center justify-center p-10">
          <Image
            src={product.image}
            alt={product.title}
            width={260}
            height={260}
            className="object-contain transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      </div>

      {/* Product Content */}
      <div className="space-y-5 p-7">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-[2px] text-emerald-600">
          {product.category}
        </p>

        {/* Product Title */}
        <h3 className="line-clamp-2 text-[1.35rem] font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-emerald-600">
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

          <span className="text-sm font-medium text-slate-700">
            {product.rating}
          </span>

          <span className="text-sm text-slate-400">
            ({product.reviews})
          </span>

        </div>

        {/* Price */}
        <div className="flex items-end gap-3">

          <span className="text-3xl font-extrabold text-emerald-600">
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

          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700">

            <ShoppingCart size={18} />

            Add to Cart

          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:scale-105 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white">

            <Eye size={20} />
          </button>

        </div>

      </div>
    </motion.article>
  );
}