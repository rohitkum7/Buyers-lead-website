// src/app/buyers/new/page.tsx

import { requireAuth } from "@/src/lib/auth-utils";
import NewBuyerForm from "@/src/components/buyers/NewBuyerForm";

export default async function NewBuyerPage() {
  // This will redirect to login if not authenticated
  await requireAuth("/buyers/new");

  return <NewBuyerForm />;
}
