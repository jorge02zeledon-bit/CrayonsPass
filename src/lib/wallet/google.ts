import { SignJWT, importPKCS8 } from "jose";
import type { Order } from "@/lib/orders";
import { site } from "@/config/site";

type ServiceAccount = { client_email: string; private_key: string };

function serviceAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_WALLET_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const txt = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const j = JSON.parse(txt) as ServiceAccount;
    return j.client_email && j.private_key ? j : null;
  } catch {
    return null;
  }
}

export function googleWalletConfigured(): boolean {
  return Boolean(process.env.GOOGLE_WALLET_ISSUER_ID && serviceAccount());
}

/** Returns a "Save to Google Wallet" URL using a generic pass object embedded in a signed JWT. */
export async function buildGoogleWalletUrl(order: Order, ticketUrl: string): Promise<string> {
  const sa = serviceAccount();
  const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID;
  if (!sa || !issuerId || !order.event) throw new Error("Google Wallet is not configured");
  const ev = order.event;
  const classId = `${issuerId}.crayonspass_${ev.slug.replace(/[^a-z0-9_]/gi, "_")}`;
  const objectId = `${issuerId}.${order.id.replace(/[^a-zA-Z0-9_]/g, "_")}`;

  const payload = {
    genericClasses: [
      {
        id: classId,
        classTemplateInfo: undefined,
      },
    ],
    genericObjects: [
      {
        id: objectId,
        classId,
        state: "ACTIVE",
        cardTitle: { defaultValue: { language: "en-US", value: site.school } },
        header: { defaultValue: { language: "en-US", value: ev.name } },
        subheader: { defaultValue: { language: "en-US", value: `${ev.dateLabel} · ${ev.timeLabel}` } },
        hexBackgroundColor: "#0b3324",
        logo: { sourceUri: { uri: `${site.url.replace(/\/$/, "")}/pass-icon.png` } },
        barcode: { type: "QR_CODE", value: ticketUrl, alternateText: order.id.slice(-8).toUpperCase() },
        textModulesData: [
          { id: "order_for", header: "Order for", body: order.purchaserName },
          { id: "attendees", header: "Attendees", body: order.attendees.map((a) => `${a.name}${a.student ? " (student)" : ""}`).join(", ") },
          { id: "arrival", header: "Arrive by", body: `${ev.arrivalLabel} (doors open for performers ${ev.performersLabel})` },
          { id: "where", header: "Where", body: `${ev.venue}, ${ev.venueAddress}` },
        ],
        linksModuleData: { uris: [{ uri: ticketUrl, description: "Open ticket" }] },
      },
    ],
  };

  const key = await importPKCS8(sa.private_key, "RS256");
  const jwt = await new SignJWT({ iss: sa.client_email, aud: "google", typ: "savetowallet", origins: [site.url], payload })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuedAt()
    .sign(key);
  return `https://pay.google.com/gp/v/save/${jwt}`;
}
