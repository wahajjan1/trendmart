"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

import { products } from "@/data/products";
import ProductCard from "@/components/FeaturedProducts/ProductCard";

import EmptyState from "./EmptyState";
import useShop from "./useShop";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export default function ProductGrid() {
  const {
    search,
    selectedCategories,
    selectedBrands,
    priceRange,
    selectedRating,
    sortBy,
  } = useShop();

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Search
      const matchesSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      // Category
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      // Brand
      const matchesBrand =
        selectedBrands.length === 0 ||
        selectedBrands.includes(product.brand);

      // Price
      const matchesPrice =
        product.price >= priceRange[0] &&
        product.price <= priceRange[1];

      // Rating
      const matchesRating =
        selectedRating === 0 ||
        product.rating >= selectedRating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating
      );
    });

    switch (sortBy) {
      case "lowToHigh":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "highToLow":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;

      default:
        break;
    }

    return filtered;
  }, [
    search,
    selectedCategories,
    selectedBrands,
    priceRange,
    selectedRating,
    sortBy,
  ]);

  if (!filteredProducts.length) {
    return <EmptyState />;
  }
    return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="grid grid-cols-1 gap-8 md:grid-cols-2"
    >
      {filteredProducts.map((product) => (
        <motion.div
          key={product.id}
          variants={itemVariants}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}