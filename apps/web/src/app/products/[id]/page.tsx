import ProductDetails from "@/features/products/components/ProductDetails";
import { Suspense} from "react";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({params}: PageProps) {
  return (
    <Suspense fallback={<div className="p-8">Loading product...</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: PageProps) {
  const { id } = await params;

  return <ProductDetails id={id} />;
}