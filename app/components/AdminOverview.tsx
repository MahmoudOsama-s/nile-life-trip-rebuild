type Booking = { id: number; tour_title: string; name: string; booking_date: string; guests: number };
type Review = { id: number; tour_title: string; name: string; rating: number; comment: string; approved: boolean };
type Tour = { id: number; title: string; price: number };

export default function AdminOverview({ tours, bookings, reviews }: { tours: Tour[]; bookings: Booking[]; reviews: Review[] }) {
  const sales = bookings.reduce((sum, b) => {
    const tour = tours.find((t) => t.title === b.tour_title);
    return sum + (tour ? tour.price * b.guests : 0);
  }, 0);
  const approved = reviews.filter((r) => r.approved).length;
  const salesByTour = tours.map((t) => {
    const total = bookings.filter((b) => b.tour_title === t.title).reduce((s, b) => s + t.price * b.guests, 0);
    return { title: t.title, total };
  });
  const maxSales = Math.max(1, ...salesByTour.map((t) => t.total));
  const stats = [
    { label: "Tours", value: tours.length },
    { label: "Bookings", value: bookings.length },
    { label: "Reviews", value: `${approved} / ${reviews.length} approved` },
    { label: "Sales", value: `$${sales.toLocaleString()}` },
  ];
  return (
    <section id="overview" className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-nile">Overview</h2>
        <p className="text-gray-600">All your site data in one place. Sales are calculated from tour price × guests.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
            <p className="font-bold tracking-widest text-gold">{s.label.toUpperCase()}</p>
            <p className="mt-2 text-3xl font-bold text-nile">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
          <h3 className="text-xl font-bold text-nile">Sales by Tour</h3>
          <div className="mt-4 space-y-4">
            {salesByTour.map((t) => (
              <div key={t.title}>
                <div className="flex justify-between font-bold text-nile"><span>{t.title}</span><span>${t.total.toLocaleString()}</span></div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-gold" style={{ width: `${(t.total / maxSales) * 100}%` }} /></div>
              </div>
            ))}
            {salesByTour.length === 0 && <p className="text-gray-600">No sales yet.</p>}
          </div>
        </div>
        <div className="rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
          <h3 className="text-xl font-bold text-nile">Latest Bookings</h3>
          <ul className="mt-4 space-y-3">
            {bookings.slice(0, 5).map((b) => (
              <li key={b.id} className="flex flex-wrap justify-between gap-2 border-b border-nile/10 pb-3 font-bold text-nile">
                <span>{b.name} — {b.tour_title}</span><span>{b.booking_date} • {b.guests} guests</span>
              </li>
            ))}
            {bookings.length === 0 && <p className="text-gray-600">No bookings yet.</p>}
          </ul>
        </div>
      </div>
    </section>
  );
}
