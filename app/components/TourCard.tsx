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
  return (
    <article className="group overflow-hidden rounded-3xl border border-nile/10 bg-white/40 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:shadow-2xl hover:ring-2 hover:ring-gold/60">
      {image && (
        <div className="relative overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={800}
            height={600}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-nile/70 px-3 py-1 text-xs font-bold text-sand backdrop-blur-md">{city}</span>
          {rating !== null && rating >= 4 && (
            <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">★ {rating} Top rated</span>
          )}
        </div>
      )}
      <div className="space-y-2 p-5">
        <h2 className="text-xl font-bold text-nile">{title}</h2>
        <p className="text-gray-600">
          📍 {city} • ⏱ {duration}h
        </p>
        {rating !== null && rating >= 4 && (
          <p className="font-bold text-gold">★ {rating}</p>
        )}
        <p className="font-bold text-nile">
          From ${price}{" "}
          {oldPrice && (
            <span className="font-normal text-gray-400 line-through">
              ${oldPrice}
            </span>
          )}
        </p>
        <a
          href={`https://wa.me/201060576267?text=${encodeURIComponent(
            `Hello Nile Life Trip, I want to book: ${title} - $${price}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-gold px-4 py-1 font-bold text-nile"
        >
          WhatsApp
        </a>
        <Link href={`/tours/${slug}`} className="ml-3 font-bold text-nile">
          View Details →
        </Link>
      </div>
    </article>
  );
}
