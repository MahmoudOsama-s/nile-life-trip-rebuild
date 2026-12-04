export default function AdminStats({
  toursCount,
  bookingsCount,
  reviewsCount,
}: {
  toursCount: number;
  bookingsCount: number;
  reviewsCount: number;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-nile p-4 text-sand">
        <p className="text-2xl font-bold">{toursCount}</p>
        <p>Tours</p>
      </div>
      <div className="rounded-2xl bg-nile p-4 text-sand">
        <p className="text-2xl font-bold">{bookingsCount}</p>
        <p>Bookings</p>
      </div>
      <div className="rounded-2xl bg-nile p-4 text-sand">
        <p className="text-2xl font-bold">{reviewsCount}</p>
        <p>Reviews</p>
      </div>
    </div>
  );
}