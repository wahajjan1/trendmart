"use client";

import { motion } from "framer-motion";

import { testimonials } from "@/data/testimonials";
import TestimonialCard from "./TestimonialCard";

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

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24 lg:py-28">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-20 flex max-w-3xl flex-col items-center text-center"
        >

          <span className="inline-flex rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-emerald-700">

            Testimonials

          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">

            What Our Customers Say

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">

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
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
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