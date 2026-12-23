// Spanish translations of Supabase tour/blog content, keyed by slug.
// English rows in the database stay the source of truth for structure,
// prices and images; when locale is "es" the text fields below replace
// the English ones, with English fallback for any slug not yet translated.
import type { Locale } from "./i18n";
import { toursEs } from "./content-es-tours";
import { blogsEs } from "./content-es-blogs";

export { toursEs, blogsEs };

type TourLike = {
  slug: string;
  title: string;
  description?: string | null;
  included?: string[] | null;
  excluded?: string[] | null;
  seo_title?: string | null;
  seo_description?: string | null;
};

export function localizeTour<T extends TourLike>(locale: Locale, tour: T): T {
  if (locale !== "es") return tour;
  const es = toursEs[tour.slug];
  if (!es) return tour;
  return {
    ...tour,
    title: es.title,
    description: es.description,
    included: es.included,
    excluded: es.excluded,
    seo_title: es.seoTitle ?? tour.seo_title,
    seo_description: es.seoDescription ?? tour.seo_description,
  };
}

type BlogLike = {
  slug: string;
  title: string;
  category: string;
  excerpt?: string | null;
  content?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
};

export function localizeBlog<T extends BlogLike>(locale: Locale, post: T): T {
  if (locale !== "es") return post;
  const es = blogsEs[post.slug];
  if (!es) return post;
  return {
    ...post,
    title: es.title,
    category: es.category,
    excerpt: es.excerpt,
    content: es.content,
    seo_title: es.seoTitle ?? post.seo_title,
    seo_description: es.seoDescription ?? post.seo_description,
  };
}
