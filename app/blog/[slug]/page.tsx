import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { supabase } from "../../lib/supabase";
import { getPostBySlug, type BlogPost } from "../../lib/blog";
import RichText from "../../components/RichText";
import { localePath, readTime, t } from "../../lib/i18n";
import { localizeBlog } from "../../lib/content-es";
import { getLocale } from "../../lib/i18n-server";
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const locale = await getLocale();
  const { slug } = await params;
  const post = await getPostBySlug(slug, locale);
  if (!post) return { title: t(locale, "meta.blog.title") };
  return {
    alternates: {
      canonical: localePath(locale, `/blog/${slug}`),
      languages: { en: `/blog/${slug}`, es: `/es/blog/${slug}`, fr: `/fr/blog/${slug}`, ru: `/ru/blog/${slug}`, tr: `/tr/blog/${slug}`, de: `/de/blog/${slug}`, "x-default": `/blog/${slug}` },
    },
    title: post.seo_title ?? `${post.title} | Nile Life Trip Blog`,
    description: post.seo_description ?? post.excerpt,
    openGraph: {
      title: post.seo_title ?? `${post.title} | Nile Life Trip Blog`,
      description: post.seo_description ?? post.excerpt,
      images: post.image ? [{ url: post.image }] : [],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const locale = await getLocale();
  await connection();
  const { slug } = await params;
  const post: BlogPost | null = await getPostBySlug(slug, locale);
  if (!post) return notFound();
  const { data: related } = await supabase.from("blog_posts").select("slug,title,image,category").neq("slug", slug).limit(4);
  return (
    <main className="bg-sand pt-24">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 p-4 sm:p-6 md:p-10 lg:grid-cols-[1fr_340px]"><article className="min-w-0 space-y-6">
        <Link href={localePath(locale, "/blog")} className="font-bold text-nile">{t(locale, "blog.backToBlog")}</Link>
        {post.image && (
          <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg">
            <Image src={post.image} alt={post.title} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        )}
        <span className="inline-block max-w-full truncate rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">{post.category}</span>
        <h1 className="break-words text-3xl font-bold leading-tight text-nile sm:text-4xl">{post.title}</h1>
        <p className="font-bold text-gray-600">{readTime(locale, post.read_time)}</p>
        <p className="text-lg leading-relaxed text-gray-700">{post.excerpt}</p>
        {post.content && <div className="rounded-3xl border border-nile/10 bg-white p-6 shadow-sm md:p-8"><RichText text={post.content} className="text-lg leading-relaxed text-gray-700" /></div>}
        <blockquote className="rounded-2xl border-l-4 border-gold bg-white/70 p-6 text-xl font-bold text-nile">{t(locale, "common.tagline")}.</blockquote>
        {post.tour_slug && (
          <div className="rounded-3xl bg-nile p-8 text-center text-sand">
            <h2 className="text-2xl font-bold">{t(locale, "blog.readyTitle")}</h2>
            <p className="mt-2 text-sand/80">{t(locale, "blog.readyText")}</p>
            <Link href={localePath(locale, `/tours/${post.tour_slug}`)} className="mt-4 inline-block rounded-full bg-gold px-8 py-3 font-bold text-nile">{t(locale, "blog.bookThisTour")}</Link>
          </div>
        )}
        </article>
        <aside className="space-y-6">
          <div className="sticky top-32 space-y-6">
            <div className="rounded-3xl bg-nile p-6 text-sand">
              <h2 className="text-xl font-bold">{t(locale, "common.tagline")}</h2>
              <p className="mt-2 text-sand/80">{t(locale, "blog.sidebarText")}</p>
              <Link href={localePath(locale, "/tours")} className="mt-4 inline-block rounded-full bg-gold px-6 py-3 font-bold text-nile">{t(locale, "common.browseTours")}</Link>
            </div>
            <div className="rounded-3xl border border-nile/10 bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-bold text-nile">{t(locale, "blog.moreStories")}</h2>
              <ul className="space-y-4">
                {(related ?? []).map((r0) => { const r = localizeBlog(locale, r0); return (
                  <li key={r.slug}><Link href={localePath(locale, `/blog/${r.slug}`)} className="group flex items-center gap-3">
                    {r.image && <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl"><Image src={r.image} alt={r.title} fill sizes="80px" className="object-cover" /></span>}
                    <span className="font-bold text-nile group-hover:text-gold">{r.title}</span>
                  </Link></li>
                ); })}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
