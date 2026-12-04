import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "../../data/blog";
export const instant = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  return { title: post ? `${post.title} | Nile Life Trip Blog` : "Blog | Nile Life Trip" };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return notFound();
  return (
    <main className="bg-sand pt-24">
      <div className="mx-auto max-w-3xl space-y-6 p-6 md:p-10">
        <Link href="/blog" className="font-bold text-nile">← Back to Blog</Link>
        <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg">
          <Image src={post.image} alt={post.title} fill className="object-cover" />
        </div>
        <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">{post.category}</span>
        <h1 className="text-4xl font-bold text-nile">{post.title}</h1>
        <p className="font-bold text-gray-600">{post.date} • {post.readTime}</p>
        <p className="text-lg leading-relaxed text-gray-700">{post.excerpt}</p>
        <p className="text-lg leading-relaxed text-gray-700">Egypt is best seen slowly, one perfect day at a time. This story is the start — the full day, with a local guide, is waiting for you on the tour page below.</p>
        <blockquote className="rounded-2xl border-l-4 border-gold bg-white/70 p-6 text-xl font-bold text-nile">See Egypt in One Perfect Day.</blockquote>
        {post.tourSlug && (
          <div className="rounded-3xl bg-nile p-8 text-center text-sand">
            <h2 className="text-2xl font-bold">Ready to live this story?</h2>
            <p className="mt-2 text-sand/80">Book the tour behind this article, with a local guide and WhatsApp confirmation.</p>
            <Link href={`/tours/${post.tourSlug}`} className="mt-4 inline-block rounded-full bg-gold px-8 py-3 font-bold text-nile">Book this tour →</Link>
          </div>
        )}
      </div>
    </main>
  );
}
