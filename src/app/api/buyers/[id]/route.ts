import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { UpdateBuyerSchema } from "@/src/lib/validations/buyer";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { Prisma } from "@prisma/client";

// ✅ GET - Fetch single buyer by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const buyer = await prisma.buyer.findUnique({
      where: { id: params.id },
    });

    if (!buyer) {
      return NextResponse.json({ error: "Buyer not found" }, { status: 404 });
    }

    // Only owner or admin can view
    if (buyer.ownerId !== session.user.id && session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ buyer });
  } catch (err) {
    console.error("Error fetching buyer:", err);
    return NextResponse.json(
      { error: "Failed to fetch buyer" },
      { status: 500 }
    );
  }
}

// ✅ PUT - Update buyer
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = UpdateBuyerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const existing = await prisma.buyer.findUnique({
      where: { id: params.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Buyer not found" }, { status: 404 });
    }

    if (existing.ownerId !== session.user.id && session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Optimistic concurrency check
    if (data.updatedAt) {
      if (new Date(existing.updatedAt).toISOString() !== data.updatedAt) {
        return NextResponse.json(
          { error: "Record changed, please refresh" },
          { status: 409 }
        );
      }
    }

    const { id, updatedAt, ...updateData } = data;

    const updated = await prisma.buyer.update({
      where: { id: params.id },
      data: updateData as Prisma.BuyerUpdateInput,
    });

    // Track changes in history
    const diff: Record<string, { old: any; new: any }> = {};
    for (const key of Object.keys(updateData)) {
      if ((updateData as any)[key] !== (existing as any)[key]) {
        diff[key] = {
          old: (existing as any)[key],
          new: (updateData as any)[key],
        };
      }
    }

    if (Object.keys(diff).length > 0) {
      await prisma.buyerHistory.create({
        data: {
          buyerId: params.id,
          changedBy: session.user.id,
          changedAt: new Date(),
          diff,
        },
      });
    }

    return NextResponse.json({ buyer: updated });
  } catch (err) {
    console.error("Error updating buyer:", err);
    return NextResponse.json(
      { error: "Failed to update buyer" },
      { status: 500 }
    );
  }
}

// ✅ DELETE - Remove buyer
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const existing = await prisma.buyer.findUnique({
      where: { id: params.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Buyer not found" }, { status: 404 });
    }

    if (existing.ownerId !== session.user.id && session.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await prisma.buyer.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "Buyer deleted successfully" });
  } catch (err) {
    console.error("Error deleting buyer:", err);
    return NextResponse.json(
      { error: "Failed to delete buyer" },
      { status: 500 }
    );
  }
}
