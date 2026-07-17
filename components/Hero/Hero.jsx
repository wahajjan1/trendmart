



"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Star,
  ShieldCheck,
  Truck,
} from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function Hero() {
  return (
   <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50 pt-24 lg:pt-28">

      {/* Background Blur */}

      <div className="absolute -left-44 top-20 h-[420px] w-[420px] rounded-full bg-emerald-200/40 blur-[150px]" />

      <div className="absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-cyan-200/40 blur-[140px]" />

     <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
         className="grid min-h-[88vh] items-center gap-12 lg:grid-cols-[1fr_0.9fr]"
        >

          {/* LEFT SIDE */}

          <div>

            <motion.div variants={item}>

              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100 px-5 py-2 text-sm font-semibold tracking-wide text-emerald-700">

                ✨ NEW COLLECTION 2026

              </span>

            </motion.div>

            <motion.h1
              variants={item}
              className="mt-8 text-4xl font-black leading-[1.05] text-slate-900 md:text-5xl lg:text-6xl"
            >

              Discover Your

              <span className="mt-2 block text-emerald-600">

                Perfect Shopping

              </span>

              Experience

            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-lg text-lg leading-8 text-slate-600"
            >

              Shop premium fashion, electronics and accessories
              with trusted quality, exclusive offers and
              lightning-fast delivery.

            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap gap-4"
            >

              <button className="group flex items-center gap-3 rounded-xl bg-emerald-600  text-lg font-semibold text-white shadow-[0_20px_40px_rgba(16,185,129,0.35)] transition duration-300 hover:-translate-y-2 hover:bg-emerald-700">

                Shop Now

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />

              </button>

              <button className="rounded-xl border-2 border-slate-300 bg-white px-7 py-3.5 text-lg font-semibold text-slate-800 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-emerald-600 hover:text-emerald-600">

                Explore

              </button>

            </motion.div>

         <motion.div
  variants={item}
  className="mt-10 flex flex-wrap gap-4"
> 
               {/* Rating Card */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                  <Star
                    size={22}
                    className="fill-yellow-400 text-yellow-500"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    4.9 Rating
                  </h3>

                  <p className="text-sm text-slate-500">
                    Trusted by 10K+ Customers
                  </p>
                </div>
              </div>

              {/* Shipping Card */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                  <Truck
                    size={22}
                    className="text-emerald-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Free Shipping
                  </h3>

                  <p className="text-sm text-slate-500">
                    Across Pakistan
                  </p>
                </div>
              </div>

              {/* Secure Card */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <ShieldCheck
                    size={22}
                    className="text-blue-600"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Secure Payment
                  </h3>

                  <p className="text-sm text-slate-500">
                    100% Protected
                  </p>
                </div>
              </div>

            </motion.div>

          </div>

          {/* RIGHT SIDE */}

          <motion.div
            variants={item}
            className="relative flex items-center justify-center lg:justify-end"
          >

            {/* Background Glow */}
            <div className="absolute h-[500px] w-[500px] rounded-full bg-emerald-300/30 blur-[130px]" />

            {/* Offer Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-4 top-5 z-20 rounded-3xl bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl"
            >
              <p className="text-sm font-semibold text-slate-500">
                Limited Offer
              </p>

              <h3 className="mt-1 text-3xl font-black text-emerald-600">
                50% OFF
              </h3>
            </motion.div>
                        {/* Hero Image */}

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
             className="relative z-10 mt-6"
            >
              <Image
                src="/images/hero3.avif"
                alt="TrendMart Hero"
               width={520}
height={580}
                priority
               className="rounded-[30px] object-cover shadow-[0_35px_80px_rgba(15,23,42,0.18)]"
              />
            </motion.div>

            {/* Shipping Card */}

            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-5 -right-5 z-20 rounded-3xl bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl"
            >

              <p className="text-sm font-semibold text-slate-500">

                Fast Delivery

              </p>

              <h3 className="mt-1 text-xl font-bold text-slate-900">

                Free Shipping

              </h3>

            </motion.div>

            {/* Happy Customer Card */}

            <motion.div
              animate={{
                x: [0, 10, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-6 top-24 z-20 rounded-3xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-xl"
            >

              <p className="text-sm text-slate-500">

                Happy Customers

              </p>

              <h2 className="text-2xl font-black text-emerald-600">

                10K+

              </h2>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>
          </section>
  );
}
    