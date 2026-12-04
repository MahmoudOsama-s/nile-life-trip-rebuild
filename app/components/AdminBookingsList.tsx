type Booking = {
  id: number;
  tour_title: string;
  name: string;
  booking_date: string;
  guests: number;
};

export default function AdminBookingsList({
  bookings,
}: {
  bookings: Booking[];
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Bookings ({bookings.length})</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl bg-white p-4 shadow"
          >
            <p className="font-bold">{booking.tour_title}</p>
            <p className="text-gray-600">
              {booking.name} — {booking.booking_date} — {booking.guests}{" "}
              guests
            </p>
          </div>
        ))
      )}
    </div>
  );
}