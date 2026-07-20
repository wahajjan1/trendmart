"use client";

import {
  CartHeader,
  CartList,
  CartSummary,
} from "@/components/cart";

import useCart from "@/context/useCart";

export default function CartPage() {
 const {
  cartItems,
  subtotal,
  shipping,
  tax,
} = useCart();

console.log("Cart Items:", cartItems);

  return (
    <main className="min-h-screen bg-slate-50">

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        {/* Header */}

        <CartHeader />

        {/* Content */}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">

          {/* Left */}

          <CartList
            cartItems={cartItems}
          />

          {/* Right */}

          <CartSummary
            subtotal={subtotal}
            shipping={shipping}
            tax={tax}
          />

        </div>

      </section>

    </main>
  );
}