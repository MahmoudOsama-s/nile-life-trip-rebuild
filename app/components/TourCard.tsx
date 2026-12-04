import Link from "next/link";
import Image from "next/image";
type TourCardProps = {
  slug: string;
  title: string;
  city: string;
  price: number;
  oldPrice: number | null;
  rating: number | null;
  duration: string;
  image: string | null;
};

export default function TourCard({
  slug,
  title,
  city,
  price,
  oldPrice,
  rating,
  duration,
  image,
}: TourCardProps) {
  const topRated = rating !== null && rating >= 4;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-nile/10 bg-white/90 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:shadow-2xl hover:ring-2 hover:ring-gold">
      {image && (
        <div className="relative h-56 shrink-0 overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={800}
            height={600}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
          <span className="absolute left-3 top-3 rounded-full bg-nile/85 px-3 py-1 text-xs font-bold text-sand backdrop-blur-md">{city}</span>
          {topRated && (
            <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">★ {rating} Top rated</span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="min-h-[3.5rem] text-xl font-bold leading-snug text-nile">{title}</h2>
        <p className="mt-1 text-sm text-gray-600">
          📍 {city} • ⏱ {duration}h
        </p>
        <p className="mt-1 h-6 font-bold text-gold">{topRated ? `★ ${rating} — Loved by guests` : ""}</p>
        <p className="mt-1 text-xl font-bold text-nile">
          From ${price}{" "}
          {oldPrice && (
            <span className="text-base font-semibold text-red-600/80 line-through">
              ${oldPrice}
            </span>
          )}
        </p>
        <div className="mt-auto space-y-2 pt-4">
          <a
            href={`https://wa.me/201060576267?text=${encodeURIComponent(
              `Hello Nile Life Trip, I want to book: ${title} - $${price}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-full bg-gold px-4 py-2.5 text-center font-bold text-nile"
          >
            WhatsApp to Book
          </a>
          <Link href={`/tours/${slug}`} className="block rounded-full border-2 border-nile px-4 py-2.5 text-center font-bold text-nile">
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
