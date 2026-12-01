import { redirect } from "next/navigation";

/** Easy-to-remember shortcut for door staff. */
export default function KioskPage() {
  redirect("/admin/scan");
}
