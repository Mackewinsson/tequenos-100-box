import { headers } from "next/headers";
import { AdminOrdersClient } from "@/components/AdminOrdersClient";
import { isBasicAuthAuthorized } from "@/lib/admin-auth";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const headerList = await headers();
  if (!isBasicAuthAuthorized(headerList.get("authorization"))) {
    return (
      <main className="min-h-screen bg-[#080B10] text-white flex items-center justify-center p-6">
        <p className="text-sm text-white/70">Acceso no autorizado.</p>
      </main>
    );
  }

  const leads = await listLeads();
  return <AdminOrdersClient initialLeads={leads} />;
}
