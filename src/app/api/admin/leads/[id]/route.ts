import { NextResponse } from "next/server";
import { isBasicAuthAuthorized, unauthorizedResponse } from "@/lib/admin-auth";
import { deleteLead, isValidLeadStatus, updateLead } from "@/lib/leads";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!isBasicAuthAuthorized(request.headers.get("authorization"))) {
    return unauthorizedResponse();
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    const updates: { status?: ReturnType<typeof String> & Parameters<typeof updateLead>[1]["status"]; notes?: string } = {};

    if (body.status !== undefined) {
      if (typeof body.status !== "string" || !isValidLeadStatus(body.status)) {
        return NextResponse.json(
          { error: "Estado no válido." },
          { status: 400 },
        );
      }
      updates.status = body.status;
    }

    if (body.notes !== undefined) {
      if (typeof body.notes !== "string") {
        return NextResponse.json(
          { error: "Notas no válidas." },
          { status: 400 },
        );
      }
      updates.notes = body.notes;
    }

    if (updates.status === undefined && updates.notes === undefined) {
      return NextResponse.json(
        { error: "No hay cambios para aplicar." },
        { status: 400 },
      );
    }

    const updated = await updateLead(id, updates);
    if (!updated) {
      return NextResponse.json(
        { error: "Pedido no encontrado." },
        { status: 404 },
      );
    }

    return NextResponse.json({ lead: updated });
  } catch (error) {
    console.error("Error in PATCH /api/admin/leads/[id]:", error);
    return NextResponse.json(
      { error: "Error interno al actualizar el pedido." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!isBasicAuthAuthorized(request.headers.get("authorization"))) {
    return unauthorizedResponse();
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteLead(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Pedido no encontrado." },
        { status: 404 },
      );
    }
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error("Error in DELETE /api/admin/leads/[id]:", error);
    return NextResponse.json(
      { error: "Error interno al eliminar el pedido." },
      { status: 500 },
    );
  }
}
