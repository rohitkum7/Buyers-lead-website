// app/buyers/[id]/page.tsx
import prisma from "@/lib/prisma";
import BuyerForm from "@/src/components/buyers/BuyerForm";
import BuyerHistory from "@/src/components/buyers/BuyerHistory";
import { requireAuth } from "@/src/lib/auth-utils";
import Link from "next/link";

interface Props {
  params: { id: string };
}

export default async function BuyerDetailPage({ params }: Props) {
  const session = await requireAuth(`/buyers/${params.id}`);
  const buyer = await prisma.buyer.findUnique({
    where: { id: params.id },
    include: {
      history: {
        orderBy: { changedAt: "desc" },
        take: 5,
        include: { changer: true },
      },
    },
  });

  if (!buyer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-sm border p-8 text-center">
          <div className="mb-4">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 20c-4.411 0-8-3.589-8-8 0-1.76.57-3.39 1.539-4.693"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Buyer Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The buyer you're looking for doesn't exist or has been removed.
          </p>
          <Link
            href="/buyers"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Back to Buyers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/buyers"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Back to Buyers
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Edit Buyer: {buyer.fullName}
                </h1>
                <p className="text-gray-600">
                  {buyer.propertyType} in {buyer.city} • Last updated{" "}
                  {new Date(buyer.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Status Badge */}
            <span
              className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                buyer.status === "New"
                  ? "bg-blue-100 text-blue-800"
                  : buyer.status === "Contacted"
                  ? "bg-yellow-100 text-yellow-800"
                  : buyer.status === "Qualified"
                  ? "bg-green-100 text-green-800"
                  : buyer.status === "Converted"
                  ? "bg-purple-100 text-purple-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {buyer.status}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Quick Info Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Info
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Contact
                  </label>
                  <div className="mt-1">
                    <p className="text-gray-900 font-medium">{buyer.phone}</p>
                    {buyer.email && (
                      <p className="text-gray-600 text-sm">{buyer.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Property
                  </label>
                  <p className="text-gray-900 mt-1">
                    {buyer.propertyType} in {buyer.city}
                    {buyer.bhk && (
                      <span className="text-gray-600"> • {buyer.bhk} BHK</span>
                    )}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Purpose
                  </label>
                  <p className="text-gray-900 mt-1">{buyer.purpose}</p>
                </div>

                {(buyer.budgetMin || buyer.budgetMax) && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Budget
                    </label>
                    <p className="text-gray-900 mt-1">
                      ₹{buyer.budgetMin?.toLocaleString() || "-"} - ₹
                      {buyer.budgetMax?.toLocaleString() || "-"}
                    </p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Timeline
                  </label>
                  <p className="text-gray-900 mt-1">{buyer.timeline}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Source
                  </label>
                  <p className="text-gray-900 mt-1">{buyer.source}</p>
                </div>

                {buyer.tags.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {buyer.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {buyer.notes && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Notes
                    </label>
                    <p className="text-gray-900 text-sm mt-1 bg-gray-50 p-3 rounded-md">
                      {buyer.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Edit Form and History */}
          <div className="lg:col-span-2 space-y-8">
            <BuyerForm buyer={buyer} />
            <BuyerHistory histories={buyer.history} />
          </div>
        </div>
      </div>
    </div>
  );
}
