"use client";

import { useState } from "react";
import {
  CreditCard,
  Landmark,
  Banknote,
  CheckCircle2,
} from "lucide-react";

export default function PaymentMethod() {
  const [selectedMethod, setSelectedMethod] = useState("card");

  const methods = [
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Visa, Mastercard, American Express",
      icon: CreditCard,
    },
    {
      id: "bank",
      title: "Bank Transfer",
      description: "Direct transfer to our bank account",
      icon: Landmark,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: Banknote,
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div className="mb-8">

        <h2 className="text-3xl font-bold text-slate-900">
          Payment Method
        </h2>

        <p className="mt-2 text-slate-500">
          Select your preferred payment option.
        </p>

      </div>

      {/* Payment Options */}

      <div className="space-y-5">

        {methods.map((method) => {
          const Icon = method.icon;

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setSelectedMethod(method.id)}
              className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                selectedMethod === method.id
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-200 hover:border-emerald-300"
              }`}
            >
              <div className="flex items-center gap-4">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                    selectedMethod === method.id
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <Icon size={24} />
                </div>

                <div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {method.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {method.description}
                  </p>

                </div>

              </div>

              {selectedMethod === method.id && (
                <CheckCircle2
                  size={28}
                  className="text-emerald-600"
                />
              )}

            </button>
          );
        })}

      </div>

      {/* Card Fields */}

      {selectedMethod === "card" && (
        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 p-6">

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Card Holder Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Card Number
            </label>

            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />

          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-semibold text-slate-700">
                Expiry Date
              </label>

              <input
                type="text"
                placeholder="MM/YY"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />

            </div>

            <div>

              <label className="mb-2 block font-semibold text-slate-700">
                CVV
              </label>

              <input
                type="password"
                placeholder="123"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />

            </div>

          </div>

        </div>
      )}

    </div>
  );
}