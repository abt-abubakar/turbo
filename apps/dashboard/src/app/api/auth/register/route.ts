import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { hashPassword, setAuthCookie, signToken } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json({ message: "All fields are required" }, { status: 400 });
  }

  await connectDB();

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return NextResponse.json({ message: "Email already registered" }, { status: 409 });
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: await hashPassword(password),
  });

  await setAuthCookie(signToken(user._id.toString()));

  return NextResponse.json(
    { user: { id: user._id.toString(), name: user.name, email: user.email } },
    { status: 201 }
  );
}