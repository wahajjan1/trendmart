"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CategoryCard({ category }) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
    >
      <div className="relative h-[290px] w-full overflow-hidden">

        <Image
          src={category.image}
          alt={category.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Premium Gradient Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-all duration-500 group-hover:from-black/70" />

        {/* Content */}

       <div className="absolute bottom-0 w-full p-6 text-center">

          <p className="text-sm font-medium tracking-wide text-gray-200">
            {category.products}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            {category.title}
          </h3>

          <div className="mt-5 flex justify-center">
  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 group-hover:bg-emerald-600">
    Shop Now

    <ArrowRight
      size={18}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </div>
</div>

        </div>

      </div>
    </motion.article>
  );
}