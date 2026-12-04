import Image from "next/image";
type GalleryProps = {
  tours: { id: number; image: string | null; title: string }[];
};

export default function Gallery({ tours }: GalleryProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Gallery</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {tours
          .filter((tour) => tour.image)
          .map((tour) => (
            <Image
              key={tour.id}  
              src={tour.image!}
              alt={tour.title}
              width={800}
              height={600}
              className="h-48 w-full rounded-2xl object-cover"
            />
          ))}
      </div>
    </section>
  );
}