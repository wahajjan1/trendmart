"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const quickLinks = [
  "Home",
  "Shop",
  "Categories",
  "Best Sellers",
  "Contact",
];

const supportLinks = [
  "FAQ",
  "Shipping",
  "Returns",
  "Privacy Policy",
  "Terms & Conditions",
];

const categoryLinks = [
  "Electronics",
  "Fashion",
  "Accessories",
  "Footwear",
  "Lifestyle",
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "#",
  },
  {
    icon: FaInstagram,
    href: "#",
  },
  {
    icon: FaTwitter,
    href: "#",
  },
  {
    icon: FaLinkedinIn,
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="mx-auto max-w-[1320px] px-6 py-20 lg:px-8">

        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <Link
              href="/"
              className="text-4xl font-black tracking-tight"
            >
              <span className="text-white">Trend</span>
              <span className="text-emerald-500">Mart</span>
            </Link>

            <p className="mt-6 leading-8 text-slate-400">

              Discover premium fashion, electronics and lifestyle
              essentials carefully selected for modern shoppers.
              Quality, style and trust — all in one place.

            </p>

            {/* Social */}

            <div className="mt-8 flex items-center gap-4">

              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.href}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-500"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}

            </div>

          </motion.div>
                    {/* Quick Links */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-6 text-xl font-bold">Quick Links</h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (
                <li key={link}>

                  <Link
                    href="#"
                    className="group inline-flex items-center gap-2 text-slate-400 transition-colors duration-300 hover:text-emerald-400"
                  >

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                    {link}

                  </Link>

                </li>
              ))}

            </ul>

          </motion.div>

          {/* Customer Support */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-6 text-xl font-bold">Customer Support</h3>

            <ul className="space-y-4">

              {supportLinks.map((link) => (
                <li key={link}>

                  <Link
                    href="#"
                    className="group inline-flex items-center gap-2 text-slate-400 transition-colors duration-300 hover:text-emerald-400"
                  >

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                    {link}

                  </Link>

                </li>
              ))}

            </ul>

          </motion.div>

          {/* Contact */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-6 text-xl font-bold">Contact Us</h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="mt-1 text-emerald-500"
                />

                <span className="text-slate-400">
                  Islamabad, Pakistan
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone
                  size={20}
                  className="text-emerald-500"
                />

                <span className="text-slate-400">
                  +92 300 1234567
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Mail
                  size={20}
                  className="text-emerald-500"
                />

                <span className="text-slate-400">
                  support@trendmart.com
                </span>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-slate-800 pt-8">

          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

            <p className="text-sm text-slate-500">
              © 2026 TrendMart. All rights reserved.
            </p>

            <p className="text-sm text-slate-500">
              Designed & Developed with ❤️ using Next.js & Tailwind CSS
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}