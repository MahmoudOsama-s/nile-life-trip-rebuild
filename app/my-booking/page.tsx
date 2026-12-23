import MyBookingClient from "../components/MyBookingClient";
import { getLocale } from "../lib/i18n-server";
export const instant = false;

// Server wrapper reading the locale so /es/my-booking renders Spanish on
// the server instead of serving the prerendered English shell.
export default async function MyBookingPage() {
  await getLocale();
  return <MyBookingClient />;
}
