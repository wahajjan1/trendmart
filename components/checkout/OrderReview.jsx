"use client";

import Image from "next/image";
import useCart from "@/context/useCart";

export default function OrderReview() {
  const { cartItems } = useCart();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      {/* Heading */}

      <div className="mb-8">

        <h2 className="text-3xl font-bold text-slate-900">
          Order Review
        </h2>

        <p className="mt-2 text-slate-500">
          Review your products before placing your order.
        </p>

      </div>

      {/* Empty */}

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">

          <h3 className="text-2xl font-bold text-slate-800">
            Your cart is empty
          </h3>

          <p className="mt-3 text-slate-500">
            Please add some products before checkout.
          </p>

        </div>
      ) : (
        <div className="space-y-5">

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="flex flex-col gap-5 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:shadow-md sm:flex-row sm:items-center"
            >

              {/* Product Image */}

              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-slate-50">

                <Image
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="object-contain"
                />

              </div>

              {/* Product Info */}

              <div className="flex-1">

                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  {item.category}
                </span>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-6 text-sm text-slate-600">

                  <span>
                    Qty:
                    <strong className="ml-2 text-slate-900">
                      {item.quantity}
                    </strong>
                  </span>

                  <span>
                    Price:
                    <strong className="ml-2 text-emerald-600">
                      ${item.price}
                    </strong>
                  </span>

                </div>

              </div>

              {/* Total */}

              <div className="text-right">

                <p className="text-sm text-slate-500">
                  Total
                </p>

                <h3 className="mt-1 text-2xl font-black text-slate-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </h3>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}