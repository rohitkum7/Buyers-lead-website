// BuyerForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UpdateBuyerSchema } from "@/src/lib/validations/buyer";

export default function BuyerForm({ buyer }: { buyer: any }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());

    const payload = {
      ...raw,
      id: buyer.id, // ensure ID is included
      budgetMin: raw.budgetMin ? Number(raw.budgetMin) : undefined,
      budgetMax: raw.budgetMax ? Number(raw.budgetMax) : undefined,
      tags: raw.tags
        ? (raw.tags as string).split(",").map((t) => t.trim())
        : [],
      updatedAt: new Date(buyer.updatedAt).toISOString(), // ensure it's a string
    };

    const parsed = UpdateBuyerSchema.safeParse(payload);
    if (!parsed.success) {
      setError("Validation failed");
      console.log(parsed.error.flatten().fieldErrors);
      setLoading(false);
      return;
    }

    const res = await fetch(`/api/buyers/${buyer.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    setLoading(false);

    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error || "Something went wrong");
    }
  }

  return (
    <div className="bg-white rounded-lg border p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Edit Buyer</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="fullName"
              defaultValue={buyer.fullName}
              placeholder="Full Name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              defaultValue={buyer.email ?? ""}
              placeholder="Email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              name="phone"
              defaultValue={buyer.phone}
              placeholder="Phone"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <input
          type="hidden"
          name="updatedAt"
          value={new Date(buyer.updatedAt).toISOString()}
        />

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
