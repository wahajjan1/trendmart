"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Eye,
  ShoppingCart,
  Star,
} from "lucide-react";

import useCart from "@/context/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <motion.article
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_22px_50px_rgba(15,23,42,0.12)]"
    >
      {/* Product Image */}

      <div className="relative overflow-hidden bg-slate-50">

        {/* Discount */}

        <div className="absolute left-5 top-5 z-20 rounded-full bg-red-500 px-4 py-1.5 text-xs font-bold text-white shadow-md">
          -{product.discount}%
        </div>

        {/* Wishlist */}

        <button className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-all duration-300 hover:bg-emerald-600 hover:text-white hover:shadow-lg">
          <Heart size={18} />
        </button>

        {/* Image */}

        <Link
          href={`/products/${product.slug}`}
          className="flex h-[250px] items-center justify-center p-6 lg:h-[260px]"
        >
          <Image
            src={product.image}
            alt={product.title}
            width={220}
            height={220}
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

      </div>

      {/* Content */}

      <div className="space-y-4 p-6">

        <p className="text-xs font-semibold uppercase tracking-[2px] text-emerald-600">
          {product.category}
        </p>

        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[56px] cursor-pointer text-xl font-bold leading-7 text-slate-900 transition-colors duration-300 hover:text-emerald-600">
            {product.title}
          </h3>
        </Link>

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

          <span className="text-[32px] font-black leading-none text-emerald-600 lg:text-3xl">
            ${product.price}
          </span>

          <span className="pb-1 text-lg text-slate-400 line-through">
            ${product.oldPrice}
          </span>

        </div>

        <div className="h-px bg-slate-200" />

        {/* Footer */}

        <div className="flex items-center gap-3">

          <button
            onClick={handleAddToCart}
            className="group/cart flex h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
          >
            <ShoppingCart
              size={18}
              className="transition-transform duration-300 group-hover/cart:-translate-x-1"
            />

            <span className="transition-transform duration-300 group-hover/cart:translate-x-1">
              Add to Cart
            </span>

          </button>

          <Link
            href={`/products/${product.slug}`}
            className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-lg"
          >
            <Eye size={20} />
          </Link>

        </div>

      </div>

    </motion.article>
  );
}