import { z } from "zod";

const cartItemSchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  price: z.number().finite().nonnegative(),
  description: z.string(),
  category: z.string(),
  image: z.string(),
  rating: z.object({
    rate: z.number().finite(),
    count: z.number().int().nonnegative(),
  }),
  quantity: z.number().int().min(1).max(5),
});

const cartResponseSchema = z.object({
  items: z.array(cartItemSchema),
});

export type CartItem = z.infer<typeof cartItemSchema>;

async function readResponse(response: Response): Promise<unknown> {
  const data: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : "Cart request failed";
    throw new Error(message);
  }

  return data;
}

export async function getCart(): Promise<CartItem[]> {
  const response = await fetch("/api/cart", {
    credentials: "include",
    cache: "no-store",
  });
  const data = await readResponse(response);
  const parsed = cartResponseSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error("Invalid cart response");
  }

  return parsed.data.items;
}

export async function saveCart(items: CartItem[]): Promise<void> {
  const response = await fetch("/api/cart", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ items }),
  });

  await readResponse(response);
}
