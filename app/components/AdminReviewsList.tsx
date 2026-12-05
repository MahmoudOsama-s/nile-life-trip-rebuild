type Review = {
  id: number;
  tour_title: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
};

export default function AdminReviewsList({
  reviews,
  onApprove,
  onDelete,
}: {
  reviews: Review[];
  onApprove: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-nile">Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p className="text-gray-600">No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-3xl border border-white/40 bg-white/80 p-5 shadow-lg backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-gold">★ {review.rating} — {review.name}</p>
              <span className={`whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold ${review.approved ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{review.approved ? "Approved" : "Waiting for approval"}</span>
            </div>
            <p className="mt-2 text-gray-700">{review.comment}</p>
            <p className="mt-1 text-sm text-gray-600">{review.tour_title}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {!review.approved && (
                <button
                  onClick={() => onApprove(review.id)}
                  className="shrink-0 rounded-full bg-gold px-4 py-2 font-bold text-nile"
                >
                  Approve
                </button>
              )}
              <button
                onClick={() => onDelete(review.id)}
                className="shrink-0 rounded-full bg-red-600 px-4 py-2 font-bold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
