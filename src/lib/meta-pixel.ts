import { SITE_CONFIG } from "@/config/catalog.config";

export function getMetaPixelId(): string {
  return (process.env.META_PIXEL_ID ?? process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "2313008990093626")
    .trim();
}

export function getMetaCapiAccessToken(): string {
  return (process.env.META_CAPI_ACCESS_TOKEN ?? "").trim();
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export type MetaStandardEvent =
  | "PageView"
  | "ViewContent"
  | "InitiateCheckout"
  | "Lead"
  | "Purchase";

export type MetaEventParams = {
  content_name?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  num_items?: number;
};

/** Browser-side Meta Pixel event (no-op when fbq is unavailable). */
export function trackMetaEvent(
  event: MetaStandardEvent,
  params?: MetaEventParams,
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }
  if (params) {
    window.fbq("track", event, { currency: "EUR", ...params });
  } else {
    window.fbq("track", event);
  }
}

type CapiUserData = {
  email?: string;
  phone?: string;
  firstName?: string;
  city?: string;
  clientIp?: string | null;
  userAgent?: string | null;
  eventSourceUrl?: string | null;
  fbp?: string | null;
  fbc?: string | null;
};

async function sha256Hex(value: string): Promise<string | undefined> {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return undefined;
  const data = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function digitsOnly(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("34") && digits.length >= 11) return digits;
  if (digits.length === 9) return `34${digits}`;
  return digits;
}

/**
 * Server-side Conversions API Lead (and similar) for iOS-resilient attribution.
 * Safe no-op when pixel ID or access token is missing.
 */
export async function sendMetaCapiEvent(input: {
  eventName: MetaStandardEvent;
  eventId?: string;
  value?: number;
  contentName?: string;
  contentIds?: string[];
  user: CapiUserData;
}): Promise<{ sent: boolean; skippedReason?: string }> {
  const pixelId = getMetaPixelId();
  const accessToken = getMetaCapiAccessToken();
  if (!pixelId || !accessToken) {
    return {
      sent: false,
      skippedReason: !pixelId ? "missing_pixel_id" : "missing_capi_token",
    };
  }

  const emailHash = input.user.email
    ? await sha256Hex(input.user.email)
    : undefined;
  const phoneNormalized = input.user.phone
    ? digitsOnly(input.user.phone)
    : "";
  const phoneHash = phoneNormalized
    ? await sha256Hex(phoneNormalized)
    : undefined;
  const fnHash = input.user.firstName
    ? await sha256Hex(input.user.firstName.split(/\s+/)[0] ?? "")
    : undefined;
  const cityHash = input.user.city
    ? await sha256Hex(input.user.city)
    : undefined;

  const user_data: Record<string, unknown> = {
    client_ip_address: input.user.clientIp || undefined,
    client_user_agent: input.user.userAgent || undefined,
    fbp: input.user.fbp || undefined,
    fbc: input.user.fbc || undefined,
  };
  if (emailHash) user_data.em = [emailHash];
  if (phoneHash) user_data.ph = [phoneHash];
  if (fnHash) user_data.fn = [fnHash];
  if (cityHash) user_data.ct = [cityHash];
  user_data.country = [await sha256Hex("es")];

  const custom_data: Record<string, unknown> = {
    currency: "EUR",
  };
  if (typeof input.value === "number") custom_data.value = input.value;
  if (input.contentName) custom_data.content_name = input.contentName;
  if (input.contentIds?.length) {
    custom_data.content_ids = input.contentIds;
    custom_data.content_type = "product";
  }

  const payload = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        event_source_url:
          input.user.eventSourceUrl || `${SITE_CONFIG.siteUrl}/`,
        action_source: "website",
        user_data,
        custom_data,
      },
    ],
  };

  const url = `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    console.error("[META_CAPI] failed", response.status, body.slice(0, 300));
    return { sent: false, skippedReason: `http_${response.status}` };
  }

  return { sent: true };
}
