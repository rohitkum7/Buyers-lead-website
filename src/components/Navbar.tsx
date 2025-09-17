"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="w-full bg-white shadow px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold text-gray-800">
        My Home
      </Link>

      <div className="flex gap-4">
        {!session ? (
          <>
            <Link
              href="/login"
              className="text-gray-700 hover:text-gray-900 px-4 py-2 rounded-md font-medium transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition"
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-red-600 hover:text-red-800 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
