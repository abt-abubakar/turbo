"use client";

import { notFound, useRouter } from "next/navigation";
import { useProduct } from "@/features/products/queries";
import Header from "@/components/Header";
import { useCart } from "@/features/cart/providers/CartContext";
import { useAuth } from "@/features/auth/providers/AuthContext";

type ProductDetailsProps = {
  id: string;
};

export default function ProductDetails({ id }: ProductDetailsProps) {
  const router = useRouter();

  const {
    addToCart,
    loading: cartLoading,
    error: cartError,
  } = useCart();
  const { user, loading } = useAuth();

  const {
    data: product,
    isPending,
    isError,
  } = useProduct(id);

  if (isPending || loading) {
    return (
      <main className="min-h-screen bg-black text-white">
        <Header />
        <div className="flex min-h-screen items-center justify-center text-sm uppercase tracking-[0.2em] text-white/50">
          Loading...
        </div>
      </main>
    );
  }

  if (isError || !product) {
    notFound();
  }

  function handleAddToCart() {
    if (!product) return;

    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/products/${id}`)}`);
      return;
    }

    addToCart(product);
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[75%_25%]">
        <section className="flex min-h-[60vh] items-center justify-center bg-black p-8 lg:min-h-screen">
          <img
            src={product.image}
            alt={product.title}
            className="h-full max-h-[85vh] w-full object-contain"
          />
        </section>

        <section className="flex flex-col justify-center px-6 py-12 lg:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">
            {product.category}
          </p>

          <h1 className="mt-5 text-2xl font-medium tracking-tight">
            {product.title}
          </h1>

          <p className="mt-4 text-lg">
            ${product.price.toFixed(2)}
          </p>

          <div className="my-8 h-px bg-white/15" />

          <p className="text-sm leading-7 text-white/60">
            {product.description}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={cartLoading || !!cartError}
            className="mt-10 w-full bg-white px-6 py-4 text-sm font-medium text-black transition-colors hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ADD TO CART
          </button>

          {cartError && (
            <p role="alert" className="mt-3 text-center text-sm text-red-400">
              {cartError}
            </p>
          )}

          <p className="mt-5 text-center text-xs text-white/40">
            Shipping calculated at checkout.
          </p>
        </section>
      </div>
    </main>
  );
}