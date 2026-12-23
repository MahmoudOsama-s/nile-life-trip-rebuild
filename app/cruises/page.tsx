import { redirect } from "next/navigation";
import { localePath } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
export const instant = false;

export default async function CruisesPage() {
  const locale = await getLocale();
  redirect(localePath(locale, "/tours?filter=Nile%20Cruise"));
}
