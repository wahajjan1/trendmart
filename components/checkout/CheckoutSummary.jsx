"use client";

import { ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import useCart from "@/context/useCart";

export default function CheckoutSummary() {
  const router = useRouter();

  const {
    subtotal,
    shipping,
    tax,
    totalPrice,
    totalItems,
    clearCart,
  } = useCart();

  const handlePlaceOrder = () => {
    // Prevent empty order
    if (totalItems === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Clear Cart
    clearCart();

    // Redirect
    router.push("/order-success");
  };

  return (
    <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div>

        <h2 className="text-3xl font-bold text-slate-900">
          Order Summary
        </h2>

        <p className="mt-2 text-slate-500">
          Review your payment details before placing your order.
        </p>

      </div>

      {/* Summary */}

      <div className="mt-8 space-y-5">

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Products
          </span>

          <span className="font-bold text-slate-900">
            {totalItems}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Subtotal
          </span>

          <span className="font-semibold text-slate-900">
            ${subtotal.toFixed(2)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Shipping
          </span>

          <span className="font-semibold text-slate-900">
            ${shipping.toFixed(2)}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-slate-600">
            Tax
          </span>

          <span className="font-semibold text-slate-900">
            ${tax.toFixed(2)}
          </span>

        </div>

        <div className="border-t border-slate-200 pt-5">

          <div className="flex items-center justify-between">

            <span className="text-xl font-bold text-slate-900">
              Grand Total
            </span>

            <span className="text-4xl font-black text-emerald-600">
              ${totalPrice.toFixed(2)}
            </span>

          </div>

        </div>

      </div>

      {/* Secure Info */}

      <div className="mt-8 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4">

        <ShieldCheck
          size={22}
          className="text-emerald-600"
        />

        <p className="text-sm text-slate-700">
          Your payment is protected with secure SSL encryption.
        </p>

      </div>

      {/* Place Order */}

      <button
        onClick={handlePlaceOrder}
        className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 font-semibold text-white transition-all duration-300 hover:bg-emerald-700 hover:shadow-[0_12px_30px_rgba(16,185,129,0.30)]"
      >

        Place Order

        <ArrowRight size={18} />

      </button>

      {/* Continue Shopping */}

      <Link
        href="/shop"
        className="mt-4 flex h-14 w-full items-center justify-center rounded-2xl border border-slate-300 font-semibold text-slate-700 transition-all duration-300 hover:border-emerald-600 hover:text-emerald-600"
      >

        Continue Shopping

      </Link>

    </div>
  );
}