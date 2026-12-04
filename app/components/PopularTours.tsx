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
    <section className="space-y-6">
      <div className="text-center">
        <p className="font-bold tracking-widest text-gold">POPULAR TOURS</p>
        <h2 className="text-3xl font-bold text-nile">Our guests love these days</h2>
        <p className="mx-auto mt-2 max-w-xl text-gray-600">Private day tours and Nile cruises, with a local guide and WhatsApp confirmation.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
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
