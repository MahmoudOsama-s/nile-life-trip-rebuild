import { supabase } from "../lib/supabase";
import TourCard from "../components/TourCard";

export const instant = false;

export default async function CruisesPage() {
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .ilike("title", "%cruise%")
    .order("id");

  if (error || !tours) {
    return <p className="p-6">Could not load cruises. Please try again later.</p>;
  }

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-3xl font-bold text-nile">Nile Cruises</h1>
      <p className="text-gray-600">
        Dinner and evening cruises on the Nile.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {tours.map((tour) => (
          <TourCard
            key={tour.id}
            slug={tour.slug}
            title={tour.title}
            city={tour.city}
            price={tour.price}
            oldPrice={tour.old_price}
            rating={tour.rating}
            duration={tour.duration}
            image={tour.image}
          />
        ))}
      </div>
    </main>
  );
}