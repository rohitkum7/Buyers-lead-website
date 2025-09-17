import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { signupSchema } from "@/src/lib/validations/user";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Zod validation here
    const parsed = signupSchema.parse(body);
    const { email, password, name } = parsed;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: { email, name, password: hashed },
    });

    return NextResponse.json({
      message: "User created",
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    if (error instanceof Error && "issues" in error) {
      // ✅ Zod validation errors
      return NextResponse.json(
        { error: "Validation failed", details: (error as any).issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
