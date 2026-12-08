import { timingSafeEqual } from "node:crypto";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function getAdminCredentials(): { user: string; password: string } | null {
  const password = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (!password) return null;
  const user = process.env.ADMIN_USER?.trim() || "admin";
  return { user, password };
}

export function isBasicAuthAuthorized(authHeader: string | null): boolean {
  const creds = getAdminCredentials();
  if (!creds || !authHeader) return false;

  const [scheme, encoded] = authHeader.split(" ");
  if (scheme?.toLowerCase() !== "basic" || !encoded) return false;

  let decoded = "";
  try {
    decoded = Buffer.from(encoded, "base64").toString("utf8");
  } catch {
    return false;
  }

  const colonIndex = decoded.indexOf(":");
  if (colonIndex === -1) return false;

  const user = decoded.slice(0, colonIndex);
  const password = decoded.slice(colonIndex + 1);

  return safeEqual(user, creds.user) && safeEqual(password, creds.password);
}

export function unauthorizedResponse(): Response {
  return new Response("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Tequeños Málaga Admin", charset="UTF-8"',
    },
  });
}
