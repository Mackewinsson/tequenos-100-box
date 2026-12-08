import { NextResponse } from "next/server";
import { isBasicAuthAuthorized, unauthorizedResponse } from "@/lib/admin-auth";
import { listLeads } from "@/lib/leads";

export async function GET(request: Request) {
  if (!isBasicAuthAuthorized(request.headers.get("authorization"))) {
    return unauthorizedResponse();
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") ?? undefined;
    const leads = await listLeads(status);
    return NextResponse.json({ leads });
  } catch (error) {
    console.error("Error in GET /api/admin/leads:", error);
    return NextResponse.json(
      { error: "Error interno al cargar los pedidos." },
      { status: 500 },
    );
  }
}
