import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { parse } from "csv-parse/sync"; // npm i csv-parse
import { z } from "zod";
import { ZodIssue } from "zod";
import { City, PropertyType, Status, Timeline } from "@prisma/client";

const buyerSchema = z.object({
  fullName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(5),
  city: z.nativeEnum(City),
  propertyType: z.nativeEnum(PropertyType),
  bhk: z.string().optional(),
  purpose: z.string().optional(),
  budgetMin: z.coerce.number().min(0),
  budgetMax: z.coerce.number().min(0),
  timeline: z.nativeEnum(Timeline),
  source: z.string().optional(),
  notes: z.string().optional(),
  tags: z.string().optional(),
  status: z.nativeEnum(Status),
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const text = await file.text();
    const records = parse(text, { columns: true, skip_empty_lines: true });

    if (records.length > 200) {
      return NextResponse.json(
        { error: "Max 200 rows allowed" },
        { status: 400 }
      );
    }

    const errors: { row: number; message: string }[] = [];
    const validRows: any[] = [];

    records.forEach((row: any, idx: number) => {
      const parsed = buyerSchema.safeParse(row);
      if (!parsed.success) {
        errors.push({
          row: idx + 2, // header is row 1
          message: parsed.error.issues
            .map((e: ZodIssue) => e.message)
            .join(", "),
        });
      } else {
        validRows.push(parsed.data);
      }
    });

    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // Insert valid rows in a transaction
    await prisma.$transaction(
      validRows.map((data) => prisma.buyer.create({ data }))
    );

    return NextResponse.json({ message: "Import successful" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
