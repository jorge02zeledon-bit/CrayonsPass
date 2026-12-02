import { PKPass } from "passkit-generator";
import type { Order } from "@/lib/orders";
import { site } from "@/config/site";
import { passImages } from "./images";

function pem(v: string | undefined): string | undefined {
  if (!v) return undefined;
  const s = v.trim();
  if (s.startsWith("-----")) return s.replace(/\\n/g, "\n");
  try { return Buffer.from(s, "base64").toString("utf8"); } catch { return undefined; }
}

export function appleWalletConfigured(): boolean {
  return Boolean(
    process.env.APPLE_PASS_TYPE_ID &&
      process.env.APPLE_TEAM_ID &&
      process.env.APPLE_PASS_CERT_PEM &&
      process.env.APPLE_PASS_KEY_PEM &&
      process.env.APPLE_WWDR_PEM,
  );
}

export async function buildApplePass(order: Order, ticketUrl: string): Promise<Buffer> {
  if (!appleWalletConfigured() || !order.event) throw new Error("Apple Wallet is not configured");
  const ev = order.event;
  const buffers: Record<string, Buffer> = {};
  for (const [name, b64] of Object.entries(passImages)) buffers[name] = Buffer.from(b64, "base64");

  const guests = order.attendees.filter((a) => !a.student).length;
  const students = order.attendees.length - guests;

  const pass = new PKPass(
    buffers,
    {
      wwdr: pem(process.env.APPLE_WWDR_PEM)!,
      signerCert: pem(process.env.APPLE_PASS_CERT_PEM)!,
      signerKey: pem(process.env.APPLE_PASS_KEY_PEM)!,
      signerKeyPassphrase: process.env.APPLE_PASS_KEY_PASSPHRASE || undefined,
    },
    {
      formatVersion: 1,
      passTypeIdentifier: process.env.APPLE_PASS_TYPE_ID!,
      teamIdentifier: process.env.APPLE_TEAM_ID!,
      serialNumber: order.id,
      organizationName: site.school,
      description: `${ev.name} ticket`,
      logoText: "CrayonsPass",
      foregroundColor: "rgb(255, 247, 232)",
      backgroundColor: "rgb(11, 51, 36)",
      labelColor: "rgb(244, 207, 111)",
    },
  );
  pass.type = "eventTicket";
  pass.setRelevantDate(new Date(ev.startsAt));
  pass.headerFields.push({ key: "date", label: "DATE", value: "Dec 4" });
  pass.primaryFields.push({ key: "event", label: "EVENT", value: ev.name });
  pass.secondaryFields.push(
    { key: "time", label: "SHOWTIME", value: ev.timeLabel },
    { key: "arrive", label: "ARRIVE BY", value: ev.arrivalLabel },
  );
  pass.auxiliaryFields.push(
    { key: "where", label: "WHERE", value: ev.venue },
    { key: "party", label: "PARTY", value: `${order.attendees.length}` },
  );
  pass.backFields.push(
    { key: "attendees", label: "Attendees", value: order.attendees.map((a) => `${a.name}${a.student ? ` (student${[a.grade, a.room].filter(Boolean).map((x) => `, ${x}`).join("")})` : ""}`).join("\n") },
    { key: "summary", label: "Tickets", value: `${guests} guest${guests === 1 ? "" : "s"} · ${students} Crayons student${students === 1 ? "" : "s"} (free)` },
    { key: "venue", label: "Venue", value: `${ev.venue}\n${ev.venueAddress}` },
    { key: "orderfor", label: "Order for", value: order.purchaserName },
    { key: "performers", label: "Doors open for actors and performers", value: ev.performersLabel },
    { key: "note", label: "Arrival", value: ev.arrivalNote },
    { key: "link", label: "Ticket link", value: ticketUrl },
  );
  pass.setBarcodes({ message: ticketUrl, format: "PKBarcodeFormatQR", messageEncoding: "iso-8859-1", altText: order.id.slice(-8).toUpperCase() });
  return pass.getAsBuffer();
}
