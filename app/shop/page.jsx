import ShopProvider from "@/components/shop/ShopProvider";

import ShopHero from "@/components/shop/ShopHero";
import ShopToolbar from "@/components/shop/ShopToolbar";
import FilterSidebar from "@/components/shop/FilterSidebar";
import ProductGrid from "@/components/shop/ProductGrid";
import Pagination from "@/components/shop/Pagination";

export default function ShopPage() {
  return (
    <ShopProvider>
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">

        {/* Hero */}

        <ShopHero />

        {/* Shop Content */}

        <section className="py-14 lg:py-20">

          <div className="mx-auto max-w-7xl px-6 lg:px-8">

            {/* Toolbar */}

            <ShopToolbar />

            {/* Main Layout */}

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[290px_1fr]">

              {/* Sidebar */}

              <aside className="hidden lg:block">

                <FilterSidebar />

              </aside>

              {/* Products */}

              <div className="space-y-14">

                <ProductGrid />

                <Pagination />

              </div>

            </div>

          </div>

        </section>

      </main>
    </ShopProvider>
  );
}