import { Resend } from "resend";
import { SITE_CONFIG } from "@/config/catalog.config";
import type { LeadRecord } from "@/lib/leads";

function cleanEnv(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function getEmailConfig() {
  return {
    resendApiKey: cleanEnv(process.env.RESEND_API_KEY),
    fromAddress:
      cleanEnv(process.env.RESEND_FROM_EMAIL) ||
      `${SITE_CONFIG.brandName} <onboarding@resend.dev>`,
    notifyAddress: cleanEnv(process.env.LEADS_NOTIFY_EMAIL),
  };
}

function orderConfirmationHtml(lead: LeadRecord): string {
  return `
    <div style="font-family: Arial, sans-serif; color: #0A0E14; line-height: 1.5;">
      <h1 style="font-size: 22px; margin-bottom: 8px;">¡Tu pedido ha quedado registrado!</h1>
      <p>Hola ${escapeHtml(lead.name)},</p>
      <p>
        Hemos recibido tu solicitud de pedido <strong>#${lead.waitlistPosition}</strong>:
      </p>
      <ul>
        <li><strong>Producto:</strong> ${escapeHtml(lead.product)}</li>
        ${lead.description ? `<li><strong>Detalle:</strong> ${escapeHtml(lead.description)}</li>` : ""}
        <li><strong>Importe:</strong> ${lead.price.toFixed(2).replace(".", ",")} €</li>
        <li><strong>Zona / Dirección:</strong> ${escapeHtml(lead.city || "Málaga capital")}</li>
      </ul>
      <p>
        <strong>Entrega exclusiva en Málaga capital los sábados.</strong>
        Te escribiremos por WhatsApp o email para confirmar tu franja horaria de reparto para el próximo sábado.
      </p>
      <p>
        <strong>${SITE_CONFIG.paymentMethod}.</strong>
        No cobramos por adelantado.
      </p>
      <p style="color: #64748b; font-size: 13px;">— Equipo ${SITE_CONFIG.brandName}</p>
    </div>
  `;
}

function ownerNotifyHtml(lead: LeadRecord): string {
  return `
    <div style="font-family: Arial, sans-serif; color: #0A0E14; line-height: 1.5;">
      <h1 style="font-size: 20px;">Nuevo pedido registrado (#${lead.waitlistPosition})</h1>
      <ul>
        <li><strong>Pedido:</strong> #${lead.waitlistPosition}</li>
        <li><strong>Nombre:</strong> ${escapeHtml(lead.name)}</li>
        <li><strong>Email:</strong> ${escapeHtml(lead.email || "—")}</li>
        <li><strong>Teléfono:</strong> ${escapeHtml(lead.phone || "—")}</li>
        <li><strong>Zona / Dirección (Málaga capital):</strong> ${escapeHtml(lead.city || "—")}</li>
        <li><strong>Producto:</strong> ${escapeHtml(lead.product)}</li>
        <li><strong>Importe:</strong> ${lead.price.toFixed(2).replace(".", ",")} €</li>
        ${lead.notes ? `<li><strong>Notas:</strong> ${escapeHtml(lead.notes)}</li>` : ""}
      </ul>
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendWaitlistEmails(lead: LeadRecord): Promise<{
  confirmationSent: boolean;
  ownerNotified: boolean;
  skippedReason?: string;
}> {
  const { resendApiKey, fromAddress, notifyAddress } = getEmailConfig();
  if (!resendApiKey) {
    console.info(
      "[email] RESEND_API_KEY missing — skipped waitlist emails (local/sample mode)",
    );
    return {
      confirmationSent: false,
      ownerNotified: false,
      skippedReason: "missing_resend_api_key",
    };
  }

  const resend = new Resend(resendApiKey);
  let confirmationSent = false;
  let ownerNotified = false;
  let skippedReason: string | undefined;

  if (lead.email) {
    try {
      const { error } = await resend.emails.send(
        {
          from: fromAddress,
          to: lead.email,
          replyTo: notifyAddress || SITE_CONFIG.email,
          subject: `${SITE_CONFIG.brandName} · Pedido #${lead.waitlistPosition} registrado`,
          html: orderConfirmationHtml(lead),
        },
        { idempotencyKey: `waitlist-confirm/${lead.id}` },
      );

      if (error) {
        console.error("[email] confirmation failed:", error.message);
        skippedReason = error.message;
      } else {
        confirmationSent = true;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[email] confirmation threw:", message);
      skippedReason = message;
    }
  } else {
    skippedReason = "missing_customer_email";
  }

  if (notifyAddress) {
    try {
      const { error } = await resend.emails.send(
        {
          from: fromAddress,
          to: notifyAddress,
          replyTo: lead.email || undefined,
          subject: `Nuevo pedido #${lead.waitlistPosition} · ${lead.name} (${lead.product})`,
          html: ownerNotifyHtml(lead),
        },
        { idempotencyKey: `waitlist-notify/${lead.id}` },
      );

      if (error) {
        console.error("[email] owner notify failed:", error.message);
      } else {
        ownerNotified = true;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[email] owner notify threw:", message);
    }
  }

  return { confirmationSent, ownerNotified, skippedReason };
}
