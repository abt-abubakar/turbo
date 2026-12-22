import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { setAuthCookie, signToken, verifyPassword } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
  }

  await connectDB();

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await verifyPassword(password, user.password))) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  await setAuthCookie(signToken(user._id.toString()));

  return NextResponse.json({
    user: { id: user._id.toString(), name: user.name, email: user.email },
  });
}