"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increase = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="space-y-3">

      <h3 className="text-lg font-bold text-slate-900">
        Quantity
      </h3>

      <div className="flex w-fit items-center overflow-hidden rounded-2xl border border-slate-200">

        <button
          onClick={decrease}
          className="flex h-14 w-14 items-center justify-center transition hover:bg-slate-100"
        >
          <Minus size={18} />
        </button>

        <span className="flex h-14 w-16 items-center justify-center border-x border-slate-200 text-lg font-bold">
          {quantity}
        </span>

        <button
          onClick={increase}
          className="flex h-14 w-14 items-center justify-center transition hover:bg-slate-100"
        >
          <Plus size={18} />
        </button>

      </div>

    </div>
  );
}