import { supabase } from "../lib/supabase";
import TourCard from "../components/TourCard";
export const instant = false;

export default async function Tours() {
  const { data: tours, error } = await supabase
    .from("tours")
    .select("*")
    .order("id");

  if (error || !tours) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">Could not load tours</h1>
        <p className="text-gray-600">Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">All Tours</h1>
      <p className="text-gray-600">
        Day tours in Cairo, Giza and Alexandria, plus Nile cruises.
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