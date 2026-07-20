"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Standard delivery usually takes 3–7 business days depending on your location.",
  },
  {
    question: "Can I return my order?",
    answer:
      "Yes. You can return eligible products within 30 days of receiving your order.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept Visa, MasterCard, JazzCash, EasyPaisa, and Cash on Delivery.",
  },
  {
    question: "How can I track my order?",
    answer:
      "After placing an order, you'll receive an email with your tracking information.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can use the contact form above, email us, or call our support team during business hours.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-4xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center">

          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-600">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900">
            Need Help?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500">
            Find quick answers to the most common questions about
            TrendMart services.
          </p>

        </div>

        {/* FAQ List */}

        <div className="space-y-5">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-6 text-left transition hover:bg-slate-50"
              >

                <h3 className="text-lg font-bold text-slate-900">
                  {faq.question}
                </h3>

                {activeIndex === index ? (
                  <ChevronUp
                    size={22}
                    className="text-emerald-600"
                  />
                ) : (
                  <ChevronDown
                    size={22}
                    className="text-slate-500"
                  />
                )}

              </button>

              {activeIndex === index && (
                <div className="border-t border-slate-200 px-6 py-5">

                  <p className="leading-8 text-slate-600">
                    {faq.answer}
                  </p>

                </div>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}