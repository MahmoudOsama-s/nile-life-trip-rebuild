import { redirect } from "next/navigation";

export default function CruisesPage() {
  redirect("/tours?filter=Nile%20Cruise");
}
