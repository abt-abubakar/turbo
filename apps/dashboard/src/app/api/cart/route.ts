import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAuthUserId } from "@/lib/auth";
import { connectDB } from "@/lib/db/mongodb";
import Cart from "@/models/Cart";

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

const cartSchema = z.object({
  items: z.array(cartItemSchema),
});

export async function GET() {
  const userId = await getAuthUserId();
  if (!userId) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  await connectDB();

  const cart = await Cart.findOne({ userId }).select("items").lean();

  return NextResponse.json({ items: cart?.items ?? [] });
}

export async function PUT(request: NextRequest) {
  const userId = await getAuthUserId();
  if (!userId) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid cart data" }, { status: 400 });
  }

  const parsed = cartSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid cart data" }, { status: 400 });
  }

  await connectDB();

  await Cart.findOneAndUpdate(
    { userId },
    { $set: { items: parsed.data.items } },
    { upsert: true, runValidators: true }
  );

  return NextResponse.json({ success: true });
}
