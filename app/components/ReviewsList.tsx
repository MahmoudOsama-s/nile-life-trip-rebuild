import Image from "next/image";
import { t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatar_url?: string | null;
};

export default async function ReviewsList({
  reviews,
}: {
  reviews: Review[];
}) {
  const locale = await getLocale();
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-nile">{t(locale, "review.listTitle")}</h2>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl bg-white p-4 shadow"
          >
            <div className="flex items-center gap-3">
              {review.avatar_url ? (
                <Image src={review.avatar_url} alt={review.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-xl font-bold text-nile">{review.name.charAt(0)}</span>
              )}
              <div>
                <p className="font-bold text-nile">{review.name}</p>
                <p className="font-bold text-gold">★ {review.rating}</p>
              </div>
            </div>
            <p className="mt-3 text-gray-600">{review.comment}</p>
          </article>
        ))
      ) : (
        <p className="text-gray-600">{t(locale, "review.noneYet")}</p>
      )}
    </section>
  );
}
