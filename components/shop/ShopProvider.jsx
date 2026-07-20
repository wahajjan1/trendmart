"use client";

import { useState } from "react";

import ShopContext from "./ShopContext";

export default function ShopProvider({ children }) {
  // Search
  const [search, setSearch] = useState("");

  // Filters
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);

  // Price
  const [priceRange, setPriceRange] = useState([0, 5000]);

  // Rating
  const [selectedRating, setSelectedRating] = useState(0);

  // Sorting
  const [sortBy, setSortBy] = useState("default");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Clear All Filters
  const clearFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 5000]);
    setSelectedRating(0);
    setSortBy("default");
    setCurrentPage(1);
  };

  const value = {
    search,
    setSearch,

    selectedCategories,
    setSelectedCategories,

    selectedBrands,
    setSelectedBrands,

    priceRange,
    setPriceRange,

    selectedRating,
    setSelectedRating,

    sortBy,
    setSortBy,

    currentPage,
    setCurrentPage,

    productsPerPage,

    clearFilters,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}