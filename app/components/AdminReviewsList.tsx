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
      <h2 className="text-xl font-bold">Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl bg-white p-4 shadow"
          >
            <p className="font-bold text-gold">★ {review.rating}</p>
            <p>{review.comment}</p>
            <p className="text-gray-600">
              {review.name} — {review.tour_title}
            </p>
            <p>{review.approved ? "Approved" : "Waiting for approval"}</p>
            {!review.approved && (
              <button
                onClick={() => onApprove(review.id)}
                className="mr-2 rounded-full bg-gold px-4 py-1 font-bold text-nile"
              >
                Approve
              </button>
            )}
            <button
              onClick={() => onDelete(review.id)}
              className="rounded-full bg-red-600 px-4 py-1 font-bold text-white"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}