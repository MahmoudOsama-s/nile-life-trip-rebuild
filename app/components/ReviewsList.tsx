type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string;
};

export default function ReviewsList({
  reviews,
}: {
  reviews: Review[];
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-nile">Reviews</h2>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl bg-white p-4 shadow"
          >
            <p className="font-bold text-gold">★ {review.rating}</p>
            <p className="text-gray-600">{review.comment}</p>
            <p className="font-bold text-nile">— {review.name}</p>
          </article>
        ))
      ) : (
        <p className="text-gray-600">No reviews yet.</p>
      )}
    </section>
  );
}