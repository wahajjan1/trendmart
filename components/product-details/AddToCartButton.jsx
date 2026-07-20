"use client";

import { ShoppingCart } from "lucide-react";
import useCart from "@/context/useCart";

export default function AddToCartButton({
  product,
  quantity = 1,
}) {
  const { addToCart, cartItems } = useCart();

  const handleAddToCart = () => {
    console.log("Before:", cartItems);

    addToCart(product, quantity);

    setTimeout(() => {
      console.log("After:", cartItems);
    }, 100);
  };

  return (
    <button
      onClick={handleAddToCart}
      className="flex h-14 flex-1 items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-8 font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
    >
      <ShoppingCart size={20} />
      <span>Add to Cart</span>
    </button>
  );
}