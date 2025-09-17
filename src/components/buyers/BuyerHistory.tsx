// BuyerHistory.tsx
export default function BuyerHistory({ histories }: { histories: any[] }) {
  if (!histories.length) {
    return (
      <div className="bg-white rounded-lg border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Changes
        </h2>
        <p className="text-gray-500">No history yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Recent Changes
      </h2>
      <div className="space-y-4">
        {histories.map((h) => {
          const diff = h.diff as Record<string, { old: any; new: any }>;

          return (
            <div key={h.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <p className="text-sm text-gray-600">
                  {new Date(h.changedAt).toLocaleString()}
                </p>
                <span className="text-sm text-gray-500">
                  by {h.changer?.name || "Unknown"}
                </span>
              </div>
              <div className="space-y-2">
                {Object.entries(diff).map(([field, { old, new: n }]) => (
                  <div key={field} className="text-sm">
                    <span className="font-medium text-gray-900">{field}:</span>
                    <span className="ml-2 text-gray-600">
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                        {old ?? "—"}
                      </span>
                      <span className="mx-2">→</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                        {n ?? "—"}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
