// BuyerImport.tsx
"use client";

import { useState } from "react";

export default function BuyerImport() {
  const [errors, setErrors] = useState<any[]>([]);
  const [success, setSuccess] = useState("");

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors([]);
    setSuccess("");

    const formData = new FormData(e.currentTarget);
    const res = await fetch("/api/buyers/import", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) {
      if (data.errors) setErrors(data.errors);
      else alert(data.error);
    } else {
      setSuccess(data.message);
    }
  };

  return (
    <div className="bg-white rounded-lg border p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Import Buyers
      </h2>

      <form onSubmit={handleUpload} className="flex items-center gap-4">
        <div className="flex-1">
          <input
            type="file"
            name="file"
            accept=".csv"
            required
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition"
        >
          Import CSV
        </button>
      </form>

      {success && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
          {success}
        </div>
      )}

      {errors.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-red-800 mb-2">
            Import Errors
          </h3>
          <div className="bg-red-50 border border-red-200 rounded-md overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-red-100">
                <tr>
                  <th className="text-left py-2 px-3 text-red-800">Row</th>
                  <th className="text-left py-2 px-3 text-red-800">Error</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-red-200">
                {errors.map((err, i) => (
                  <tr key={i}>
                    <td className="py-2 px-3 text-red-700">{err.row}</td>
                    <td className="py-2 px-3 text-red-700">{err.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
