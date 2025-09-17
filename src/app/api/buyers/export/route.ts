import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Parser } from "json2csv"; // npm i json2csv
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const where: Prisma.BuyerWhereInput = {};

  if (searchParams.get("city")) where.city = searchParams.get("city") as any;
  if (searchParams.get("propertyType"))
    where.propertyType = searchParams.get("propertyType") as any;
  if (searchParams.get("timeline"))
    where.timeline = searchParams.get("timeline") as any;
  if (searchParams.get("status"))
    where.status = searchParams.get("status") as any;
  if (searchParams.get("q")) {
    where.OR = [
      { fullName: { contains: searchParams.get("q")!, mode: "insensitive" } },
      { phone: { contains: searchParams.get("q")!, mode: "insensitive" } },
      { email: { contains: searchParams.get("q")!, mode: "insensitive" } },
    ];
  }

  const buyers = await prisma.buyer.findMany({
    where,
    orderBy: { updatedAt: "desc" },
  });

  const fields = [
    "fullName",
    "email",
    "phone",
    "city",
    "propertyType",
    "bhk",
    "purpose",
    "budgetMin",
    "budgetMax",
    "timeline",
    "source",
    "notes",
    "tags",
    "status",
  ];

  const parser = new Parser({ fields });
  const csv = parser.parse(buyers);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="buyers.csv"',
    },
  });
}
