import { supabase } from "../lib/supabase";
import HeroSlider from "./HeroSlider";

export default async function Hero() {
  const { data } = await supabase
    .from("hero_slides")
    .select("id, title, subtitle, image")
    .eq("active", true)
    .order("sort_order", { ascending: true });
  return <HeroSlider slides={data ?? []} />;
}
