import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { getAuthUserId } from "@/lib/auth";
import User from "@/models/User";

export async function GET() {
  const userId = await getAuthUserId();
  if (!userId) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  await connectDB();

  const user = await User.findById(userId).select("_id name email").lean();
  if (!user) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: { id: user._id.toString(), name: user.name, email: user.email },
  });
}