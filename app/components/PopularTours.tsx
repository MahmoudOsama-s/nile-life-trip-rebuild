import TourCard from "./TourCard";

type PopularToursProps = {
  tours: {
    id: number;
    slug: string;
    title: string;
    city: string;
    price: number;
    old_price: number | null;
    rating: number | null;
    duration: string;
    image: string | null;
  }[];
};

export default function PopularTours({ tours }: PopularToursProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Popular Tours</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {tours.slice(0, 3).map((tour) => (
          <TourCard
            key={tour.id}
            slug={tour.slug}
            title={tour.title}
            city={tour.city}
            price={tour.price}
            oldPrice={tour.old_price}
            rating={tour.rating}
            duration={tour.duration}
            image={tour.image}
          />
        ))}
      </div>
    </section>
  );
}