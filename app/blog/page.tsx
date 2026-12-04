import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "../lib/blog";
export const instant = false;

export const metadata = {
  title: "Blog | Nile Life Trip",
  description: "Travel stories from Egypt: Giza, Cairo, Alexandria and the Nile.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <main className="bg-sand pt-24">
      <div className="mx-auto max-w-6xl space-y-10 p-6 md:p-10">
        <div className="text-center">
          <p className="font-bold tracking-widest text-gold">OUR BLOG</p>
          <h1 className="text-4xl font-bold text-nile">Stories from Egypt</h1>
          <p className="mx-auto mt-2 max-w-xl text-gray-600">Travel stories, tips and food from our days in Cairo, Giza, Alexandria and the Nile.</p>
        </div>
        {posts.length === 0 && <p className="text-center text-gray-600">No articles yet. Add your first article from the admin dashboard.</p>}
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative block h-[420px] overflow-hidden rounded-3xl shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              {post.image && <Image src={post.image} alt={post.title} width={900} height={700} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />}
              <div className="absolute inset-0 bg-gradient-to-t from-nile/95 via-nile/30 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">{post.category}</span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md">
                  <h2 className="text-xl font-bold leading-snug text-white">{post.title}</h2>
                  <p className="mt-1 text-sm text-white/85">{post.excerpt}</p>
                  <p className="mt-2 text-sm font-bold text-gold">{post.read_time} →</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
