"use client";

import { motion } from "framer-motion";

import { testimonials } from "@/data/testimonials";
import TestimonialCard from "./TestimonialCard";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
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
    },
  },
};

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-28 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
       className="mx-auto mb-20 max-w-2xl text-center"
        >

          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold uppercase tracking-[3px] text-emerald-700">
            Testimonials
          </span>

          <h2 className="mt-5 text-4xl font-black text-slate-900 md:text-5xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Thousands of customers trust TrendMart for premium quality,
            exceptional service and a seamless online shopping experience.
          </p>

        </motion.div>

        {/* Testimonials Grid */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
         className="grid gap-10 md:grid-cols-2 xl:grid-cols-3"
        >

          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}