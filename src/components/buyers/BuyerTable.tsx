// BuyerTable.tsx
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface Props {
  buyers: any[];
  page: number;
  totalPages: number;
}

export default function BuyerTable({ buyers, page, totalPages }: Props) {
  const { data: session } = useSession();
  const router = useRouter();

  const isAdmin = session?.user?.role === "admin";

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this buyer?")) return;

    const res = await fetch(`/api/buyers/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.refresh();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to delete");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Name
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Phone
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                City
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Property
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Budget
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Timeline
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Status
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Updated
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {buyers.map((b) => {
              const canEdit = isAdmin || b.ownerId === session?.user?.id;

              return (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {b.fullName}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{b.phone}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{b.city}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {b.propertyType}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {b.budgetMin || "-"} – {b.budgetMax || "-"}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {b.timeline}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        b.status === "New"
                          ? "bg-blue-100 text-blue-800"
                          : b.status === "Contacted"
                          ? "bg-yellow-100 text-yellow-800"
                          : b.status === "Qualified"
                          ? "bg-green-100 text-green-800"
                          : b.status === "Converted"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {new Date(b.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/buyers/${b.id}`}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        View
                      </Link>

                      {canEdit && (
                        <Link
                          href={`/buyers/${b.id}/edit`}
                          className="text-sm text-green-600 hover:text-green-800 font-medium"
                        >
                          Edit
                        </Link>
                      )}

                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(b.id)}
                          className="text-sm text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 py-4 border-t bg-gray-50">
        {Array.from({ length: totalPages }, (_, i) => (
          <Link
            key={i + 1}
            href={`/buyers?page=${i + 1}`}
            className={`px-3 py-2 text-sm font-medium rounded-md transition ${
              page === i + 1
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border"
            }`}
          >
            {i + 1}
          </Link>
        ))}
      </div>
    </div>
  );
}
