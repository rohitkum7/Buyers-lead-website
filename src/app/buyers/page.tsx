// app/buyers/page.tsx

import { Prisma, City, PropertyType, Status, Timeline } from "@prisma/client";
import prisma from "@/lib/prisma";
import BuyerTable from "@/src/components/buyers/BuyerTable";
import BuyerFilters from "@/src/components/buyers/BuyerFilters";
import BuyerImport from "@/src/components/buyers/BuyerImport";
import BuyerExport from "@/src/components/buyers/BuyerExport";
import Link from "next/link";
import { requireAuth } from "@/src/lib/auth-utils";

const PAGE_SIZE = 10;

export default async function BuyersPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    city?: string;
    propertyType?: string;
    status?: string;
    timeline?: string;
    q?: string;
  }>;
}) {
  const session = await requireAuth("/buyers");

  // ✅ Await searchParams before use
  const params = await searchParams;

  const page = Number(params.page) || 1;
  const skip = (page - 1) * PAGE_SIZE;

  // Prisma filters
  const where: Prisma.BuyerWhereInput = {};

  if (params.city && Object.values(City).includes(params.city as City)) {
    where.city = params.city as City;
  }

  if (
    params.propertyType &&
    Object.values(PropertyType).includes(params.propertyType as PropertyType)
  ) {
    where.propertyType = params.propertyType as PropertyType;
  }

  if (
    params.status &&
    Object.values(Status).includes(params.status as Status)
  ) {
    where.status = params.status as Status;
  }

  if (
    params.timeline &&
    Object.values(Timeline).includes(params.timeline as Timeline)
  ) {
    where.timeline = params.timeline as Timeline;
  }

  if (params.q) {
    where.OR = [
      { fullName: { contains: params.q, mode: "insensitive" } },
      { phone: { contains: params.q, mode: "insensitive" } },
      { email: { contains: params.q, mode: "insensitive" } },
    ];
  }

  const [buyers, total] = await Promise.all([
    prisma.buyer.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip,
      take: PAGE_SIZE,
    }),
    prisma.buyer.count({ where }),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Buyer Leads</h1>
            <div className="flex items-center gap-3">
              <BuyerExport filters={params} />
              <Link
                href="/buyers/new"
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition"
              >
                Add New Lead
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <BuyerImport />
        <BuyerFilters initialFilters={params} />
        <BuyerTable buyers={buyers} page={page} totalPages={totalPages} />
      </div>
    </div>
  );
}
