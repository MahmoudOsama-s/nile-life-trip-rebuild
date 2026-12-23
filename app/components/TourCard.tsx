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
    <article className="group relative h-[420px] overflow-hidden rounded-3xl shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {image && (
        <Image
          src={image}
          alt={title}
          width={800}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-nile/95 via-nile/30 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-nile/85 px-3 py-1 text-xs font-bold text-sand backdrop-blur-md">{city}</span>
      {topRated && (
        <span className="absolute right-4 top-4 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">★ {rating} • Top rated</span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md">
          <h2 className="text-xl font-bold leading-snug text-white">{title}</h2>
          <p className="mt-1 text-sm text-white/85">{city} • {duration}h</p>
          <p className="mt-2 text-xl font-bold text-white">
            From ${price}{" "}
            {oldPrice && <span className="text-base font-semibold text-gold line-through">${oldPrice}</span>}
          </p>
          <div className="mt-3 flex gap-2">
            <a
              href={`https://wa.me/201226036805?text=${encodeURIComponent(`Hello Nile Life Trip, I want to book: ${title} - $${price} (from your website nilelifetrip.com)`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 whitespace-nowrap rounded-full bg-gold px-3 py-2 text-center text-sm font-bold text-nile"
            >
              WhatsApp
            </a>
            <Link href={`/tours/${slug}`} className="flex-1 whitespace-nowrap rounded-full border border-white/50 bg-white/15 px-3 py-2 text-center text-sm font-bold text-white backdrop-blur-md">
              Details →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
