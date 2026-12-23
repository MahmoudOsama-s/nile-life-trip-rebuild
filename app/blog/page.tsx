import Image from "next/image";
import { getPublishedPosts } from "../lib/blog";
import BlogExplorer from "../components/BlogExplorer";
import { localePath, t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";
export const instant = false;

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: localePath(locale, "/blog"),
      languages: { en: "/blog", es: "/es/blog", fr: "/fr/blog", ru: "/ru/blog", tr: "/tr/blog", de: "/de/blog", "x-default": "/blog" },
    },
    title: t(locale, "meta.blog.title"),
    description: t(locale, "meta.blog.description"),
    openGraph: { title: t(locale, "meta.blog.title"), description: t(locale, "meta.blog.description") },
  };
}

export default async function BlogPage() {
  const locale = await getLocale();
  const posts = await getPublishedPosts(locale);
  return (
    <main className="bg-sand">
      <section className="relative overflow-hidden">
        <Image src="/giza-pyramids.jpg" alt={t(locale, "popular.imageAlt")} fill className="object-cover" />
        <div className="absolute inset-0 bg-nile/70" />
        <div className="relative mx-auto max-w-[1440px] p-10 pt-32 text-center text-sand md:p-16 md:pt-36">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "blog.eyebrow")}</p>
          <h1 className="mt-2 text-5xl font-bold">{t(locale, "blog.title")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sand/90">{t(locale, "blog.subtitle")}</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] p-6 md:p-10">
        {posts.length === 0 ? (
          <p className="text-center text-gray-600">{t(locale, "blog.noArticles")}</p>
        ) : (
          <BlogExplorer posts={posts} />
        )}
      </div>
    </main>
  );
}
