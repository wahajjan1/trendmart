"use client";

import { Send } from "lucide-react";

export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your message has been sent successfully!");
  };

  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-14 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-600">
              Send Message
            </span>

            <h2 className="mt-6 text-4xl font-black text-slate-900">
              We'd Love To Hear From You
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              Have questions about our products, orders, or services?
              Fill out the form and our support team will get back to
              you as soon as possible.
            </p>

            <div className="mt-10 rounded-3xl bg-slate-50 p-8">

              <h3 className="text-2xl font-bold text-slate-900">
                Why Contact Us?
              </h3>

              <ul className="mt-6 space-y-4 text-slate-600">

                <li>✅ Fast Customer Support</li>

                <li>✅ Product Recommendations</li>

                <li>✅ Order Tracking Assistance</li>

                <li>✅ Refund & Return Help</li>

              </ul>

            </div>

          </div>

          {/* Right */}

          <form
            onSubmit={handleSubmit}
            className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-sm"
          >

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />

              </div>

            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold text-slate-700">
                  Phone
                </label>

                <input
                  type="tel"
                  placeholder="+92 300 1234567"
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold text-slate-700">
                  Subject
                </label>

                <input
                  type="text"
                  required
                  placeholder="Order Inquiry"
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />

              </div>

            </div>

            <div className="mt-6">

              <label className="mb-2 block font-semibold text-slate-700">
                Message
              </label>

              <textarea
                rows={6}
                required
                placeholder="Write your message..."
                className="w-full rounded-2xl border border-slate-200 bg-white p-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />

            </div>

            <button
              type="submit"
              className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
            >

              <Send size={20} />

              Send Message

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}