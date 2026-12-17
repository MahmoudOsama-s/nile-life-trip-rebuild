import TourCard from "./TourCard";
import Image from "next/image";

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
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794765_IMG_5380.webp" alt="Giza Pyramids" fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/70" />
      <div className="relative space-y-6 p-8 md:p-12">
        <div className="text-center">
          <p className="font-bold tracking-widest text-gold">POPULAR TOURS</p>
          <h2 className="text-3xl font-bold text-sand">Our guests love these days</h2>
          <p className="mx-auto mt-2 max-w-xl text-sand/85">Private day tours and Nile cruises, with a local guide and WhatsApp confirmation.</p>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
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
      </div>
    </section>
  );
}
