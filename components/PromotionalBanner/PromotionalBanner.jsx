"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, BadgePercent } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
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
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function PromotionalBanner() {
  return (
<section className="bg-slate-50 py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 shadow-[0_30px_80px_rgba(16,185,129,0.35)]"
        >

          {/* Decorative Blur */}

          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="grid items-center gap-10 px-8 py-10 lg:grid-cols-2 lg:px-16 lg:py-12">

            {/* LEFT SIDE */}

            <motion.div
              variants={itemVariants}
              className="relative z-10"
            >

              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-xl">

                <Sparkles size={16} className="text-yellow-300" />

                <span className="text-sm font-semibold uppercase tracking-[2px] text-white">

                  Summer Sale 2026

                </span>

              </div>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">

                Up To

                <span className="block text-yellow-300">

                  50% OFF

                </span>

                Premium Collection

              </h2>

              <p className="mt-5 max-w-lg text-base leading-8 text-emerald-50 md:text-lg">

                Discover premium fashion, accessories and lifestyle
                essentials carefully selected for modern shopping.
                Enjoy exclusive deals with trusted quality and
                lightning-fast delivery.

              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <button className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-emerald-700 shadow-xl transition-all duration-300 hover:-translate-y-1">

                  Shop Now

                  <ArrowRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </button>

                <button className="rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-emerald-700">

                  Explore Deals

                </button>

              </div>

            </motion.div>

            {/* RIGHT SIDE */}

            <motion.div
              variants={itemVariants}
              className="relative flex justify-center lg:justify-end"
            >

              {/* Floating Discount Card */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute left-0 top-10 z-20 rounded-3xl bg-white px-6 py-5 shadow-2xl"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">

                    <BadgePercent
                      size={22}
                      className="text-emerald-600"
                    />

                  </div>

                  <div>

                    <p className="text-sm text-slate-500">

                      Limited Offer

                    </p>

                    <h3 className="text-2xl font-black text-emerald-600">

                      50% OFF

                    </h3>

                  </div>

                </div>

              </motion.div>
                            {/* Image Glow */}

              <div className="absolute h-[430px] w-[430px] rounded-full bg-white/20 blur-[120px]" />

              {/* Banner Image */}

              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >

        <Image
  src="/images/banner/banner-model.jpg"
  alt="Summer Collection"
  width={440}
  height={540}
  priority
  className="h-auto max-h-[520px] w-auto rounded-[30px] object-cover drop-shadow-[0_35px_80px_rgba(15,23,42,0.25)]"
/>

              </motion.div>

              {/* Happy Customers Card */}

              <motion.div
                animate={{
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-4 bottom-8 z-20 rounded-3xl bg-white px-6 py-5 shadow-2xl"
              >

                <p className="text-sm font-medium text-slate-500">
                  Happy Customers
                </p>

                <h3 className="mt-1 text-2xl font-black text-emerald-600">
                  25K+
                </h3>

              </motion.div>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}