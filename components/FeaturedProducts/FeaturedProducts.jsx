"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function FeaturedProducts() {
  return (
    <section className="bg-slate-50 py-24 lg:py-28">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-20 flex max-w-4xl flex-col items-center text-center"
        >

          <span className="inline-flex rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-emerald-700">

            Featured Products

          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">

            Our Featured Products

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">

            Explore our carefully selected premium products crafted with
            quality, innovation and modern design to provide an exceptional
            shopping experience.

          </p>

        </motion.div>

        {/* Products */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4"
        >

          {products.map((product) => (

            <motion.div
              key={product.id}
              variants={itemVariants}
            >

              <ProductCard product={product} />

            </motion.div>

          ))}

        </motion.div>

        {/* Button */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >

          <button className="group inline-flex h-14 items-center gap-3 rounded-full bg-emerald-600 px-9 font-semibold text-white shadow-[0_15px_35px_rgba(16,185,129,0.28)] transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_20px_40px_rgba(16,185,129,0.35)]">

            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              View All Products
            </span>

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />

          </button>

        </motion.div>

      </div>

    </section>
  );
}