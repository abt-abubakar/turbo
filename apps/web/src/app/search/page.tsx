import Header from "@/components/Header";
import ProductGrid from "@/features/products/components/ProductGrid";

export default function SearchPage() {
  return (
    <main>
      <Header />
      <ProductGrid showSearch />
    </main>
  );
}
