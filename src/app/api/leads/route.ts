import { NextResponse } from "next/server";
import {
  BOX50_PRODUCT,
  CATALOG_PRICES,
  SITE_CONFIG,
} from "@/config/catalog.config";
import { sendWaitlistEmails } from "@/lib/email";
import { createWaitlistLead, getWaitlistStats } from "@/lib/leads";
import { sendMetaCapiEvent } from "@/lib/meta-pixel";

const PRODUCT_DEFAULT = BOX50_PRODUCT.name;
const DESCRIPTION_DEFAULT = BOX50_PRODUCT.description;
const PRICE_DEFAULT = CATALOG_PRICES.box50Price;

function readCookie(
  cookieHeader: string | null,
  name: string,
): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(name.length + 1));
}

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
    const contentIds = Array.isArray(body.contentIds)
      ? body.contentIds.filter((id: unknown) => typeof id === "string")
      : [];

    if (!phone.trim()) {
      return NextResponse.json(
        { error: "Se requiere un teléfono WhatsApp para confirmar la entrega." },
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

    const emailResult = await sendWaitlistEmails(lead);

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

    const cookieHeader = request.headers.get("cookie");
    const forwarded = request.headers.get("x-forwarded-for");
    const clientIp = forwarded?.split(",")[0]?.trim() || null;

    sendMetaCapiEvent({
      eventName: "Lead",
      eventId: lead.id,
      value: lead.price,
      contentName: lead.product,
      contentIds: contentIds.length ? contentIds : undefined,
      user: {
        email: lead.email,
        phone: lead.phone,
        firstName: lead.name,
        city: lead.city,
        clientIp,
        userAgent: request.headers.get("user-agent"),
        eventSourceUrl: request.headers.get("referer") || SITE_CONFIG.siteUrl,
        fbp: readCookie(cookieHeader, "_fbp"),
        fbc: readCookie(cookieHeader, "_fbc"),
      },
    }).catch((err) => {
      console.error("[META_CAPI] lead error:", err);
    });

    console.info(
      `[LEAD] new ${lead.id} #${lead.waitlistPosition} email=${emailResult.confirmationSent} owner=${emailResult.ownerNotified}${emailResult.skippedReason ? ` reason=${emailResult.skippedReason}` : ""}`,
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
