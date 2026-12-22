import {Product} from "./schema";

export async function getProducts() : Promise<Product[]>{
    const res = await fetch('https://fakestoreapi.com/products');
    if(!res.ok) throw new Error("Failed to fetch products");
    
    const product = await res.json();

    return product.map(
        (item: any) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            image: item.image,
            description: item.description,
            category: item.category,
        })
    )
}

export async function getProductById(
  id: string
): Promise<Product | null> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!response.ok) throw new Error("Failed to fetch product");

  const product = await response.text();

  return product ?  JSON.parse(product) : null;

}