//src/app/api/buyers/new/route.ts

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CreateBuyerSchema } from "@/src/lib/validations/buyer";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { BHK, Prisma } from "@prisma/client";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = CreateBuyerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const map: Record<string, BHK> = {
    "1": BHK.One,
    "2": BHK.Two,
    "3": BHK.Three,
    "4": BHK.Four,
    Studio: BHK.Studio,
  };

  try {
    const buyer = await prisma.buyer.create({
      data: {
        ...parsed.data,
        bhk: parsed.data.bhk ? map[parsed.data.bhk] : undefined,
        ownerId: session.user.id,
      },
    });

    await prisma.buyerHistory.create({
      data: {
        buyerId: buyer.id,
        changedBy: session.user.id,
        changedAt: new Date(),
        diff: { created: data } as Prisma.InputJsonValue,
      },
    });

    return NextResponse.json({ buyer });
  } catch (err) {
    console.error("Error creating buyer:", err);
    return NextResponse.json(
      { error: "Failed to create buyer" },
      { status: 500 }
    );
  }
}
