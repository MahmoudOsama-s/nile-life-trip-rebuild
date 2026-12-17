import { supabase } from "../lib/supabase";
import ToursFilter from "../components/ToursFilter";
export const instant = false;

export default async function Tours({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter } = await searchParams;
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
    <main className="p-6 pt-24 space-y-4">
      <h1 className="text-2xl font-bold">All Tours</h1>
      <p className="text-gray-600">
        Day tours in Cairo, Giza and Alexandria, plus Nile cruises.
      </p>
      <ToursFilter tours={tours} initialTab={filter ?? "All"} />
    </main>
  );
}
