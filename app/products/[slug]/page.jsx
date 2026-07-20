import { notFound } from "next/navigation";

import { products } from "@/data/products";

import ProductBreadcrumb from "@/components/product-details/ProductBreadcrumb";
import ProductGallery from "@/components/product-details/ProductGallery";
import ProductInfo from "@/components/product-details/ProductInfo";
import RelatedProducts from "@/components/product-details/RelatedProducts";

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  return (
    <main className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <ProductBreadcrumb product={product} />

        <section className="mt-10 grid gap-12 lg:grid-cols-2">

          <ProductGallery product={product} />

          <ProductInfo product={product} />

        </section>

        <RelatedProducts products={relatedProducts} />

      </div>

    </main>
  );
}