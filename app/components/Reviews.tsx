import { supabase } from "../lib/supabase";

export default async function Reviews() {
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (!reviews || reviews.length === 0) {
    return (
      <section className="space-y-4 rounded-2xl bg-nile p-8 text-sand">
        <h2 className="text-2xl font-bold">What our guests say</h2>
        <p className="text-xl">No reviews yet.</p>
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-2xl bg-nile p-8 text-sand">
      <h2 className="text-2xl font-bold">What our guests say</h2>
      {reviews.map((review) => (
        <div key={review.id}>
          <p className="text-xl">“{review.comment}”</p>
          <p className="font-bold text-gold">
            ★ {review.rating} — {review.name}, {review.tour_title}
          </p>
        </div>
      ))}
    </section>
  );
}