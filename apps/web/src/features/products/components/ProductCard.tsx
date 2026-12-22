import type { Product } from "@/features/products/schema";
import Link from "next/link";


type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>

    <article className="group cursor-pointer">
    
      <div className="relative aspect-square  overflow-hidden bg-transparent">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-101"
        />
      </div>

    </article>
    </Link>
  );
}