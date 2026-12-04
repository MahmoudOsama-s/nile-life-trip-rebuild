import BookingForm from "../../components/BookingForm";
import { supabase } from "../../lib/supabase";
import ReviewForm from "../../components/ReviewForm";
import ReviewsList from "../../components/ReviewsList";
import Image from "next/image";
export const instant = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: tour } = await supabase
    .from("tours")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!tour) {
    return {
      title: "Tour not found | Nile Life Trip",
      description: "This tour does not exist.",
    };
  }

  return {
    title: `${tour.title} | Nile Life Trip`,
    description: tour.description,
  };
}
export async function generateStaticParams() {
  const { data: tours } = await supabase.from("tours").select("slug");
  return (tours ?? []).map((tour) => ({ slug: tour.slug }));
}

export default async function TourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: tour, error } = await supabase
    .from("tours")
    .select("*")
    .eq("slug", slug)
    .single();

  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("tour_slug", slug)
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error || !tour) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">Tour not found</h1>
        
      </main>
    );
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">{tour.title}</h1>
      {tour.image && (
        <Image
          src={tour.image}
          alt={tour.title}
          width={1200}
          height={800}
          className="h-72 w-full rounded-2xl object-cover"
        />
      )}
      <p>
        {tour.city} - {tour.duration}
      </p>
      <p className="text-gray-600">{tour.description}</p>
      <p className="font-bold">From ${tour.price}</p>
      <BookingForm title={tour.title} />
      <ReviewForm tourSlug={tour.slug} tourTitle={tour.title} />
      <ReviewsList reviews={reviews ?? []} />
    </main>
  );
}