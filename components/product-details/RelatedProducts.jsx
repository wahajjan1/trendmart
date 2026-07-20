"use client";

import ProductCard from "@/components/FeaturedProducts/ProductCard";

export default function RelatedProducts({ products }) {
  if (!products.length) return null;

  return (
    <section className="mt-20">

      <div className="mb-10">

        <h2 className="text-4xl font-black text-slate-900">
          Related Products
        </h2>

        <p className="mt-3 text-slate-500">
          You may also like these products.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>
  );
}