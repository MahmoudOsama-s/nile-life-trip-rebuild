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
    <article className="overflow-hidden rounded-2xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg">
      {image && (
        <Image
          src={image}
          alt={title}
          width={800}
          height={600}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="space-y-2 p-4">
        <h2 className="text-xl font-bold text-nile">{title}</h2>
        <p className="text-gray-600">
          {city} - {duration}
        </p>
        {rating && (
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
        <Link href={`/tours/${slug}`} className="font-bold text-blue-600">
          View Details →
        </Link>
      </div>
    </article>
  );
}