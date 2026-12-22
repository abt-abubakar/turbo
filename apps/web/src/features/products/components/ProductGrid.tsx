"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useProducts } from "@/features/products/queries";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  showSearch = false,
}: {
  showSearch?: boolean;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data: products,
    isPending,
    isError,
    error,
  } = useProducts();

  const normalizedSearch = searchTerm.trim().toLowerCase();
  let productContent = (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="aspect-square animate-pulse bg-white/10"
        />
      ))}
    </div>
  );

  if (isError) {
    productContent = (
      <p className="py-16 text-center text-sm text-red-400">
        {error.message}
      </p>
    );
  } else if (!isPending && products) {
    const filteredProducts = products.filter(
      (product) =>
        typeof product.title === "string" &&
        product.title.toLowerCase().includes(normalizedSearch)
    );

    productContent =
      filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-1 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-white/50">
          No products found for &ldquo;{searchTerm.trim()}&rdquo;.
        </p>
      );
  }

  const searchField = showSearch && (
    <div className="mx-auto mb-8 max-w-2xl">
      <label htmlFor="product-search" className="sr-only">
        Search products by name
      </label>
      <div className="flex items-center gap-3 border-b border-white/30 py-3 text-white/60 focus-within:border-white">
        <Search size={18} aria-hidden="true" />
        <input
          id="product-search"
          type="text"
          inputMode="search"
          autoFocus
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search products..."
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            aria-label="Clear product search"
            className="text-white/60 transition-opacity hover:opacity-70"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section className="min-h-screen bg-black px-4 pb-10 pt-24 md:px-6">
      {searchField}
      {productContent}
    </section>
  );
}