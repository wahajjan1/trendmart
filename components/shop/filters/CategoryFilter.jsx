"use client";

import useShop from "../useShop";

const categories = [
  { name: "All Products", value: "all", count: 120 },
  { name: "Smart Watch", value: "Smart Watch", count: 1 },
  { name: "Headphones", value: "Headphones", count: 1 },
  { name: "Shoes", value: "Shoes", count: 1 },
  { name: "Laptop", value: "Laptop", count: 1 },
];

export default function CategoryFilter() {
  const {
    selectedCategories,
    setSelectedCategories,
    setCurrentPage,
  } = useShop();

  const handleCategoryChange = (category) => {
    if (category === "all") {
      setSelectedCategories([]);
      setCurrentPage(1);
      return;
    }

    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }

    setCurrentPage(1);
  };

  return (
    <div>

      {/* Heading */}

      <h3 className="mb-5 text-lg font-bold text-slate-900">
        Categories
      </h3>

      {/* Categories */}

      <div className="space-y-3">

        {categories.map((category) => (

          <label
            key={category.value}
            className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2 transition-all duration-300 hover:border-slate-200 hover:bg-slate-50"
          >

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={
                  category.value === "all"
                    ? selectedCategories.length === 0
                    : selectedCategories.includes(category.value)
                }
                onChange={() =>
                  handleCategoryChange(category.value)
                }
                className="h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />

              <span className="text-sm font-medium text-slate-700 transition-colors duration-300 group-hover:text-slate-900">

                {category.name}

              </span>

            </div>

            <span className="ml-auto inline-flex h-6 min-w-[34px] items-center justify-center rounded-full bg-slate-100 px-2.5 text-xs font-semibold text-slate-500">

              {category.count}

            </span>

          </label>

        ))}

      </div>

    </div>
  );
}