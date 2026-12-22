"use client";

import { useProducts } from "@/features/products/queries";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const {
    data: products,
    isPending,
    isError,
    error,
  } = useProducts();

  if (isPending) {
    return (
      <div className="grid grid-cols-2 gap-2 px-4 pt-24 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square animate-pulse bg-white/10"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="px-6 pt-24 text-center text-sm text-red-400">
        {error.message}
      </p>
    );
  }

  return (
    <section className="min-h-screen bg-black px-4 pb-10 pt-24 md:px-6">
      <div className="grid grid-cols-2 gap-x-1 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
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