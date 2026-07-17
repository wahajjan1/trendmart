"use client";

import { motion } from "framer-motion";
import CategoryCard from "./CategoryCard";
import { categories } from "@/data/categories";

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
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
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        {/* Heading */}
      <motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  variants={sectionVariants}
  className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center"
>
          <span className="text-sm font-semibold uppercase tracking-[4px] text-emerald-600">
            Shop By Category
          </span>

       <h2 className="mt-3 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Featured Categories
          </h2>

 <p  className="mt-6 max-w-2xl text-center text-lg leading-relaxed text-slate-600">
  Explore our premium collections carefully selected
  <br className="hidden md:block" />
  to match your everyday lifestyle and fashion needs.
</p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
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