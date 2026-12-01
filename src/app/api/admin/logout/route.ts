import { NextResponse } from "next/server";
import { clearStaffCookie } from "@/lib/admin-auth";

export async function POST(req: Request) {
  await clearStaffCookie();
  return NextResponse.redirect(new URL("/admin/login", req.url), 303);
}
