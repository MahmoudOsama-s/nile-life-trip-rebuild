import { supabase } from "./lib/supabase";
import Hero from "./components/Hero";
import ChooseYourDay from "./components/ChooseYourDay";
import Gallery from "./components/Gallery";
import PopularTours from "./components/PopularTours";
import WhyUs from "./components/WhyUs";
import BookingSteps from "./components/BookingSteps";
import Reviews from "./components/Reviews";
import FinalCta from "./components/FinalCta";
export const instant = false;

export default async function Home() {
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .order("id");

  return (
    <main className="p-6 space-y-6">
      <Hero />
      <ChooseYourDay />
      {tours && <PopularTours tours={tours} />}
      {tours && <Gallery tours={tours} />}
      <WhyUs />
      <BookingSteps />
      <Reviews />
      <FinalCta />
  </main>
  );
}
