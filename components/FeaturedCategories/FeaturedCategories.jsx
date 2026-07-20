"use client";

import { motion } from "framer-motion";
import CategoryCard from "./CategoryCard";
import { categories } from "@/data/categories";

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function FeaturedCategories() {
  return (
    <section
  id="featured-categories"
  className="bg-white py-24 lg:py-28"
>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-20 flex max-w-3xl flex-col items-center text-center"
        >

          <span className="inline-flex rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-emerald-700">

            Shop By Category

          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">

            Featured Categories

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">

            Explore our premium collections carefully selected to match your everyday lifestyle and fashion needs.

          </p>

        </motion.div>

        {/* Categories Grid */}

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4"
        >

          {categories.map((category) => (

            <motion.div
              key={category.id}
              variants={cardVariants}
            >

              <CategoryCard category={category} />

            </motion.div>

          ))}

        </motion.div>

      </div>

    </section>
  );
}