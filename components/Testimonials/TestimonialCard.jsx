"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.article
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
    >
      {/* Quote Icon */}

      <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 transition-all duration-300 group-hover:bg-emerald-600">

        <Quote
          size={20}
          className="text-emerald-600 transition-all duration-300 group-hover:rotate-12 group-hover:text-white"
        />

      </div>

      {/* Rating */}

      <div className="mb-6 flex items-center gap-1">

        {[...Array(testimonial.rating)].map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-amber-400 text-amber-400"
          />
        ))}

      </div>

      {/* Review */}

      <p className="min-h-[160px] text-[17px] leading-8 text-slate-600">

        "{testimonial.review}"

      </p>

      {/* Divider */}

      <div className="my-7 h-px bg-slate-200" />

      {/* Customer */}

      <div className="flex items-center gap-4">

        <div className="overflow-hidden rounded-full border-2 border-emerald-100">

          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={68}
            height={68}
            className="h-[68px] w-[68px] object-cover transition-transform duration-500 group-hover:scale-105"
          />

        </div>

        <div>

          <h3 className="text-lg font-bold text-slate-900">

            {testimonial.name}

          </h3>

          <p className="mt-1 text-sm font-medium text-emerald-600">

            {testimonial.role}

          </p>

        </div>

      </div>

      {/* Decorative Glow */}

      <div className="absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-emerald-100/40 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    </motion.article>
  );
}