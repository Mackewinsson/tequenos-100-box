import { NextResponse } from "next/server";
import { BOX50_PRODUCT, CATALOG_PRICES, SITE_CONFIG } from "@/config/catalog.config";
import { sendWaitlistEmails } from "@/lib/email";
import { createWaitlistLead, getWaitlistStats } from "@/lib/leads";

const PRODUCT_DEFAULT = BOX50_PRODUCT.name;
const DESCRIPTION_DEFAULT = BOX50_PRODUCT.description;
const PRICE_DEFAULT = CATALOG_PRICES.box50Price;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name : "";
    const email = typeof body.email === "string" ? body.email : "";
    const phone = typeof body.phone === "string" ? body.phone : "";
    const city = typeof body.city === "string" ? body.city : "";
    const product =
      typeof body.product === "string" ? body.product : PRODUCT_DEFAULT;
    const description =
      typeof body.description === "string"
        ? body.description
        : DESCRIPTION_DEFAULT;
    const price =
      typeof body.price === "number" && Number.isFinite(body.price)
        ? body.price
        : PRICE_DEFAULT;
    const notes = typeof body.notes === "string" ? body.notes : "";

    if (!email.trim() && !phone.trim()) {
      return NextResponse.json(
        { error: "Se requiere al menos un email o teléfono de contacto." },
        { status: 400 },
      );
    }

    if (!name.trim()) {
      return NextResponse.json(
        { error: "Se requiere un nombre." },
        { status: 400 },
      );
    }

    const { lead, alreadyJoined } = await createWaitlistLead({
      name,
      email,
      phone,
      city,
      product,
      description,
      price,
      notes,
    });

    const emailResult = alreadyJoined
      ? { confirmationSent: false, ownerNotified: false, skippedReason: "already_joined" }
      : await sendWaitlistEmails(lead);

    if (!alreadyJoined && SITE_CONFIG.leadWebhookUrl) {
      fetch(SITE_CONFIG.leadWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: SITE_CONFIG.domain,
          lead,
        }),
      }).catch((err) => {
        console.error("[LEAD] webhook error:", err);
      });
    }

    console.info(
      `[LEAD] ${alreadyJoined ? "existing" : "new"} ${lead.id} #${lead.waitlistPosition} email=${emailResult.confirmationSent}`,
    );

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      waitlistPosition: lead.waitlistPosition,
      alreadyJoined,
      batchStatus: "registered",
      email: {
        confirmationSent: emailResult.confirmationSent,
        ownerNotified: emailResult.ownerNotified,
      },
      message: alreadyJoined
        ? "Ya teníamos un pedido tuyo registrado. Lo hemos recuperado con tu mismo número."
        : "Pedido registrado. Entregamos los sábados en Málaga capital; pago en efectivo a la entrega. Te confirmaremos tu franja por WhatsApp.",
    });
  } catch (error) {
    console.error("Error in /api/leads:", error);
    return NextResponse.json(
      { error: "Error interno al registrar el lead." },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const stats = await getWaitlistStats();
    return NextResponse.json({
      totalLeads: stats.totalLeads,
      latestPosition: stats.latestPosition,
    });
  } catch (error) {
    console.error("Error in GET /api/leads:", error);
    return NextResponse.json(
      { error: "Error interno al consultar la lista de espera." },
      { status: 500 },
    );
  }
}
