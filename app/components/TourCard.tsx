import Link from "next/link";
import Image from "next/image";
import { localePath, placeName, t, whatsappTourUrl } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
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

export default async function TourCard({
  slug,
  title,
  city,
  price,
  oldPrice,
  rating,
  duration,
  image,
}: TourCardProps) {
  const locale = await getLocale();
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
      <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
        <span className="min-w-0 max-w-[45%] truncate rounded-full bg-nile/85 px-2.5 py-1 text-[11px] font-bold text-sand backdrop-blur-md sm:px-3 sm:text-xs">{placeName(locale, city)}</span>
        {topRated && (
          <span className="shrink-0 whitespace-nowrap rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-nile sm:px-3 sm:text-xs">★ {rating} • {t(locale, "common.topRated")}</span>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md">
          <h2 className="line-clamp-3 break-words text-lg font-bold leading-snug text-white sm:text-xl">{title}</h2>
          <p className="mt-1 text-sm text-white/85">{placeName(locale, city)} • {duration}h</p>
          <p className="mt-2 text-xl font-bold text-white">
            {t(locale, "common.from")} ${price}{" "}
            {oldPrice && <span className="text-base font-semibold text-gold line-through">${oldPrice}</span>}
          </p>
          <div className="mt-3 flex gap-2">
            <a
              href={whatsappTourUrl(locale, title, price)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 flex-1 whitespace-nowrap rounded-full bg-gold px-2 py-2 text-center text-[13px] font-bold text-nile sm:px-3 sm:text-sm"
            >
              WhatsApp
            </a>
            <Link href={localePath(locale, `/tours/${slug}`)} className="min-w-0 flex-1 truncate whitespace-nowrap rounded-full border border-white/50 bg-white/15 px-2 py-2 text-center text-[13px] font-bold text-white backdrop-blur-md sm:px-3 sm:text-sm">
              {t(locale, "common.details")}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
