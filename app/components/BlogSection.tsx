import Image from "next/image";
import Link from "next/link";
import { getPublishedPosts } from "../lib/blog";
import { localePath, readTime, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

export default async function BlogSection() {
  const locale = await getLocale();
  const posts = await getPublishedPosts(locale);
  if (posts.length === 0) return null;
  const [featured, ...rest] = posts;
  const small = rest.slice(0, 2);
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "blogSection.eyebrow")}</p>
          <h2 className="text-3xl font-bold text-nile">{t(locale, "blogSection.title")}</h2>
        </div>
        <Link href={localePath(locale, "/blog")} className="hidden rounded-full bg-nile px-6 py-3 font-bold text-sand md:inline-block">{t(locale, "blogSection.viewAll")}</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Link href={localePath(locale, `/blog/${featured.slug}`)} className="group relative block h-[420px] overflow-hidden rounded-3xl shadow-lg">
          {featured.image && <Image src={featured.image} alt={featured.title} width={900} height={700} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />}
          <div className="absolute inset-0 bg-gradient-to-t from-nile/95 via-nile/30 to-transparent" />
          <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile sm:left-4 sm:top-4">{featured.category}</span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="text-2xl font-bold leading-snug text-white">{featured.title}</h3>
            <p className="mt-1 text-sm text-white/85">{featured.excerpt}</p>
            <p className="mt-2 text-sm font-bold text-gold">{readTime(locale, featured.read_time)}</p>
          </div>
        </Link>
        <div className="grid gap-6">
          {small.map((post) => (
            <Link key={post.slug} href={localePath(locale, `/blog/${post.slug}`)} className="group grid grid-cols-[160px_1fr] gap-4 overflow-hidden rounded-3xl bg-white/80 shadow-lg backdrop-blur-md">
              <div className="relative h-full min-h-[180px] overflow-hidden">
                {post.image && <Image src={post.image} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-110"  sizes="(max-width: 768px) 100vw, 50vw" />}
              </div>
              <div className="space-y-2 p-5">
                <span className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">{post.category}</span>
                <h3 className="text-lg font-bold leading-snug text-nile">{post.title}</h3>
                <p className="text-sm font-bold text-gray-600">{readTime(locale, post.read_time)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Link href={localePath(locale, "/blog")} className="inline-block rounded-full bg-nile px-6 py-3 font-bold text-sand md:hidden">{t(locale, "blogSection.viewAll")}</Link>
    </section>
  );
}
