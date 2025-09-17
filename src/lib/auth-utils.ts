import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../app/api/auth/[...nextauth]/route";

export async function requireAuth(redirectTo: string = "/buyers") {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=" + encodeURIComponent(redirectTo));
  }

  return session;
}
