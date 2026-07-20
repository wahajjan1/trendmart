"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function ProductGallery({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.image);

  // Future me multiple images hongi.
  const images = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Main Image */}

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        {/* Discount */}

        <span className="absolute left-6 top-6 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
          -{product.discount}%
        </span>

        {/* New */}

        {product.isNew && (
          <span className="absolute left-6 top-20 rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white">
            NEW
          </span>
        )}

        {/* Wishlist */}

        <button className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-emerald-600 hover:text-white">
          <Heart size={20} />
        </button>

        {/* Image */}

        <div className="flex h-[500px] items-center justify-center">

          <Image
            src={selectedImage}
            alt={product.title}
            width={450}
            height={450}
            priority
            className="object-contain transition duration-500 hover:scale-105"
          />

        </div>

      </div>

      {/* Thumbnails */}

      <div className="grid grid-cols-4 gap-4">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`overflow-hidden rounded-2xl border-2 p-3 transition ${
              selectedImage === image
                ? "border-emerald-500"
                : "border-slate-200 hover:border-emerald-400"
            }`}
          >
            <Image
              src={image}
              alt={product.title}
              width={90}
              height={90}
              className="mx-auto object-contain"
            />
          </button>

        ))}

      </div>
    </motion.div>
  );
}