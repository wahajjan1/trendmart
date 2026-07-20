"use client";

import useShop from "../useShop";

const brands = [
  { name: "Apple", count: 8 },
  { name: "Samsung", count: 9 },
  { name: "Nike", count: 10 },
  { name: "Adidas", count: 11 },
  { name: "Sony", count: 12 },
  { name: "Puma", count: 13 },
];

export default function BrandFilter() {
  const {
    selectedBrands,
    setSelectedBrands,
    setCurrentPage,
  } = useShop();

  const handleBrandChange = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(
        selectedBrands.filter((item) => item !== brand)
      );
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }

    setCurrentPage(1);
  };

  return (
    <div>

      {/* Heading */}

      <h3 className="mb-5 text-lg font-bold text-slate-900">
        Brands
      </h3>

      {/* Brand List */}

      <div className="space-y-3">

        {brands.map((brand) => (

          <label
            key={brand.name}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2 transition-all duration-300 hover:border-slate-200 hover:bg-slate-50"
          >

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.name)}
                onChange={() => handleBrandChange(brand.name)}
                className="h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />

              <span className="text-sm font-medium text-slate-700 transition-colors duration-300 group-hover:text-slate-900">
                {brand.name}
              </span>

            </div>

            <span className="ml-auto flex h-7 min-w-[42px] items-center justify-center rounded-full bg-slate-100 px-3 text-xs font-semibold text-slate-500">
              {brand.count}
            </span>

          </label>

        ))}

      </div>

    </div>
  );
}