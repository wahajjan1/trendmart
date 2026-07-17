"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-white pt-32 pb-28 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 px-8 py-20 lg:px-20 shadow-[0_25px_60px_rgba(16,185,129,0.25)] lg:px-20"
        >

          {/* Decorative Blur */}

          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">

            {/* Icon */}

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-xl">

              <Mail size={30} className="text-white" />

            </div>

            {/* Heading */}

            <h2 className="mt-6 lack text-4xl font-black leading-tight md:text-5xl lg:text-6xl">

              Stay Updated

            </h2>

            {/* Paragraph */}

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-50">

              Subscribe to our newsletter and receive exclusive offers,
              premium collections and the latest updates delivered
              directly to your inbox.

            </p>

            {/* Form */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <input
                type="email"
                placeholder="Enter your email address"
                className="h-14 flex-1 rounded-full border-0 bg-white px-6 text-slate-700 outline-none ring-0 placeholder:text-slate-400"
              />

              <button className="group inline-flex h-14 min-w-[220px] items-center justify-center gap-3 rounded-full bg-slate-900 px-10 font-semibold text-white transition-all duration-300 hover:bg-black hover:shadow-xl">

                Subscribe

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </button>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}