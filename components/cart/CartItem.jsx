"use client";

import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

import useCart from "@/context/useCart";

export default function CartItem({ item }) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">

      <div className="grid gap-6 lg:grid-cols-[130px_1fr_auto]">

        {/* Product Image */}

        <div className="flex h-32 items-center justify-center rounded-2xl bg-slate-50 p-4">

          <Image
            src={item.image}
            alt={item.title}
            width={110}
            height={110}
            className="object-contain"
          />

        </div>

        {/* Product Info */}

        <div className="space-y-4">

          <div>

            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              {item.category}
            </span>

            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {item.title}
            </h3>

          </div>

          <div className="flex flex-wrap gap-6 text-sm">

            {/* Price */}

            <div>

              <span className="text-slate-500">
                Price
              </span>

              <p className="mt-1 text-lg font-bold text-emerald-600">
                ${item.price}
              </p>

            </div>

            {/* Quantity */}

            <div>

              <span className="text-slate-500">
                Quantity
              </span>

              <div className="mt-2 flex w-fit items-center overflow-hidden rounded-xl border border-slate-200">

                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="flex h-10 w-10 items-center justify-center transition hover:bg-slate-100"
                >
                  <Minus size={16} />
                </button>

                <span className="flex h-10 w-12 items-center justify-center border-x border-slate-200 font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="flex h-10 w-10 items-center justify-center transition hover:bg-slate-100"
                >
                  <Plus size={16} />
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex flex-col items-end justify-between">

          <button
            onClick={() => removeFromCart(item.id)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-200 text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white"
          >

            <Trash2 size={18} />

          </button>

          <div className="text-right">

            <span className="text-sm text-slate-500">
              Subtotal
            </span>

            <h4 className="mt-1 text-2xl font-black text-slate-900">
              ${(item.price * item.quantity).toFixed(2)}
            </h4>

          </div>

        </div>

      </div>

    </div>
  );
}