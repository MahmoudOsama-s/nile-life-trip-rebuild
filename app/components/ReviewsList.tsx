import Image from "next/image";

type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar_url?: string | null;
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
            <div className="flex items-center gap-3">
              {review.avatar_url ? (
                <Image src={review.avatar_url} alt={review.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-xl font-bold text-nile">{review.name.charAt(0)}</span>
              )}
              <div>
                <p className="font-bold text-nile">{review.name}</p>
                <p className="font-bold text-gold">★ {review.rating}</p>
              </div>
            </div>
            <p className="mt-3 text-gray-600">{review.comment}</p>
          </article>
        ))
      ) : (
        <p className="text-gray-600">No reviews yet.</p>
      )}
    </section>
  );
}
