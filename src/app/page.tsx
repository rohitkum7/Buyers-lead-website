// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl mb-6">
            Streamline Your Real Estate Lead Management
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Capture, organize, and track buyer leads efficiently. From initial
            contact to successful conversion, manage your entire sales pipeline
            in one place.
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-12 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-blue-600 text-2xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Lead Capture
              </h3>
              <p className="text-gray-600">
                Quickly capture buyer information with smart forms and
                validation
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-blue-600 text-2xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Pipeline Tracking
              </h3>
              <p className="text-gray-600">
                Track leads through every stage from qualification to conversion
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-blue-600 text-2xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Smart Organization
              </h3>
              <p className="text-gray-600">
                Filter by location, property type, budget, and timeline
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 flex justify-center">
            <Link
              href="/buyers"
              className="px-6 py-3 bg-blue-600 text-white font-medium text-lg rounded-md shadow hover:bg-blue-700 transition"
            >
              Go to Buyer Leads
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
