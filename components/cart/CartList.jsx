"use client";

import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";

export default function CartList({ cartItems }) {
  if (!cartItems.length) {
    return <EmptyCart />;
  }

  return (
    <div className="space-y-6">

      {cartItems.map((item) => (

        <CartItem
          key={item.id}
          item={item}
        />

      ))}

    </div>
  );
}