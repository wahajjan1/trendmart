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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-emerald-200 hover:shadow-xl"
    >
      {/* Product Image */}

      <div className="relative bg-slate-50">

        {/* Badge */}

        <div className="absolute left-5 top-5 z-20 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white">

          {product.badge}

        </div>

        {/* Wishlist */}

        <button className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-all duration-300 hover:bg-emerald-600 hover:text-white">

          <Heart size={18} />

        </button>

        {/* Product Image */}

        <div className="flex h-[250px] items-center justify-center p-8">

          <Image
            src={product.image}
            alt={product.title}
            width={220}
            height={220}
            className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />

        </div>

      </div>

      {/* Content */}

      <div className="p-6">

        {/* Category */}

        <p className="text-xs font-semibold uppercase tracking-[2px] text-emerald-600">

          {product.category}

        </p>

        {/* Title */}

        <h3 className="mt-2 min-h-[56px] text-lg font-bold leading-7 text-slate-900 transition-colors duration-300 group-hover:text-emerald-600">

          {product.title}

        </h3>

        {/* Rating */}

        <div className="mt-4 flex items-center gap-2">

          <div className="flex">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={15}
                className="fill-amber-400 text-amber-400"
              />
            ))}
          </div>

          <span className="text-sm font-medium text-slate-600">

            {product.rating}

          </span>

          <span className="text-sm text-slate-400">

            ({product.reviews})

          </span>

        </div>
                {/* Price */}

        <div className="mt-5 flex items-center gap-3">

          <span className="text-2xl font-bold text-slate-900">
            ${product.price}
          </span>

          <span className="text-lg text-slate-400 line-through">
            ${product.oldPrice}
          </span>

        </div>

        {/* Divider */}

        <div className="my-6 h-px bg-slate-200" />

        {/* Bottom */}

        <div className="flex items-center justify-between gap-3">

          <button className="group flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-900 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white">

            <ShoppingCart
              size={18}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            Add to Cart

          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white">

            <Heart size={18} />

          </button>

        </div>

      </div>

    </motion.article>
  );
}