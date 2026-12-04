type Tour = {
  id: number;
  slug: string;
  title: string;
  city: string;
  price: number;
  duration: string;
  description: string;
  image: string | null;
  old_price: number | null;
  rating: number | null;
};

export default function AdminToursList({
  tours,
  onDelete,
  onEdit,
}: {
  tours: Tour[];
  onDelete: (id: number) => void;
  onEdit: (tour: Tour) => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Tours ({tours.length})</h2>
      {tours.map((tour) => (
        <div
          key={tour.id}
          className="flex items-center justify-between rounded-2xl bg-white p-4 shadow"
        >
          <p>
            {tour.title} — {tour.city} — ${tour.price}
          </p>
          <button
            onClick={() => onEdit(tour)}
            className="mr-2 rounded-full bg-gold px-4 py-1 font-bold text-nile"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(tour.id)}
            className="rounded-full bg-red-600 px-4 py-1 font-bold text-white"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}