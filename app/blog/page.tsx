import Image from "next/image";
import { getPublishedPosts } from "../lib/blog";
import BlogExplorer from "../components/BlogExplorer";
export const instant = false;

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog | Nile Life Trip",
  description: "Travel stories from Egypt: Giza, Cairo, Alexandria and the Nile.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/giza-pyramids.jpg" alt="Giza Pyramids" fill className="object-cover" />
        <div className="absolute inset-0 bg-nile/70" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="font-bold tracking-widest text-gold">STORIES &amp; TRAVEL TIPS</p>
          <h1 className="mt-2 text-5xl font-bold">Our Blog</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">Travel stories, tips and food from our days in Cairo, Giza, Alexandria and the Nile.</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        {posts.length === 0 ? (
          <p className="text-center text-gray-600">No articles yet. Add your first article from the admin dashboard.</p>
        ) : (
          <BlogExplorer posts={posts} />
        )}
      </div>
    </main>
  );
}
