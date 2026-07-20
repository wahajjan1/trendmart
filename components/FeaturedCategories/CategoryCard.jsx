"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CategoryCard({ category }) {
  return (
    <motion.article
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
    >
      {/* Image */}

      <div className="relative h-[320px] overflow-hidden">

        <Image
          src={category.image}
          alt={category.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-all duration-300 group-hover:from-black/75" />

        {/* Content */}

        <div className="absolute bottom-0 w-full p-7 text-center">

          <p className="text-sm font-medium tracking-[1px] text-slate-200">

            {category.products}

          </p>

          <h3 className="mt-2 text-[28px] font-bold tracking-tight text-white">

            {category.title}

          </h3>

          {/* Button */}

          <div className="mt-6 flex justify-center">

            <div className="group/button inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-emerald-600 hover:shadow-lg">

              <span className="transition-transform duration-300 group-hover/button:-translate-x-1">
                Shop Now
              </span>

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover/button:translate-x-2"
              />

            </div>

          </div>

        </div>

      </div>

    </motion.article>
  );
}