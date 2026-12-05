import Image from "next/image";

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
    const count = bookings.filter((b) => b.tour_title === t.title).length;
    return { title: t.title, total, count };
  });
  const maxSales = Math.max(1, ...salesByTour.map((t) => t.total));
  const maxCount = Math.max(1, ...salesByTour.map((t) => t.count));
  const stats = [
    { label: "Tours", value: String(tours.length), icon: "🗺️" },
    { label: "Bookings", value: String(bookings.length), icon: "📅" },
    { label: "Reviews", value: `${approved} / ${reviews.length} approved`, icon: "⭐" },
    { label: "Sales", value: `$${sales.toLocaleString()}`, icon: "💰" },
  ];
  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl shadow-lg">
        <Image src="/nile-cruise-sunset.webp" alt="Nile sunset" width={1200} height={300} className="h-44 w-full object-cover" />
        <div className="absolute inset-0 bg-nile/70" />
        <div className="absolute inset-0 flex flex-col justify-center p-6">
          <h2 className="text-3xl font-bold text-sand">Welcome back 👋</h2>
          <p className="mt-1 text-sand/90">All your site data in one place. Sales are calculated from tour price × guests.</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md transition hover:-translate-y-1">
            <p className="text-2xl">{s.icon}</p>
            <p className="mt-2 font-bold tracking-widest text-gold">{s.label.toUpperCase()}</p>
            <p className="mt-1 text-2xl font-bold text-nile">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md">
          <h3 className="text-xl font-bold text-nile">📊 Sales by Tour</h3>
          <div className="mt-4 space-y-4">
            {salesByTour.map((t) => (
              <div key={t.title}>
                <div className="flex flex-wrap justify-between gap-2 font-bold text-nile"><span>{t.title}</span><span>${t.total.toLocaleString()}</span></div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-gold" style={{ width: `${(t.total / maxSales) * 100}%` }} /></div>
              </div>
            ))}
            {salesByTour.length === 0 && <p className="text-gray-600">No sales yet.</p>}
          </div>
        </div>
        <div className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md">
          <h3 className="text-xl font-bold text-nile">📈 Bookings by Tour</h3>
          <div className="mt-4 space-y-4">
            {salesByTour.map((t) => (
              <div key={t.title}>
                <div className="flex flex-wrap justify-between gap-2 font-bold text-nile"><span>{t.title}</span><span>{t.count} bookings</span></div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-nile" style={{ width: `${(t.count / maxCount) * 100}%` }} /></div>
              </div>
            ))}
            {salesByTour.length === 0 && <p className="text-gray-600">No bookings yet.</p>}
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md">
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
    </section>
  );
}
