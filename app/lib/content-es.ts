// Translated Supabase tour/blog content (Spanish + French + Russian + Turkish + German), keyed by slug.
// English rows in the database stay the source of truth for structure,
// prices and images; when locale is "es"/"fr"/"ru"/"tr"/"de" the text fields below replace
// the English ones, with English fallback for any slug not yet translated.
import type { Locale } from "./i18n";
import { toursEs } from "./content-es-tours";
import { blogsEs } from "./content-es-blogs";
import { toursFr } from "./content-fr-tours";
import { blogsFr } from "./content-fr-blogs";
import { toursRu } from "./content-ru-tours";
import { blogsRu } from "./content-ru-blogs";
import { toursTr } from "./content-tr-tours";
import { blogsTr } from "./content-tr-blogs";
import { toursDe } from "./content-de-tours";
import { blogsDe } from "./content-de-blogs";

export { toursEs, blogsEs, toursFr, blogsFr, toursRu, blogsRu, toursTr, blogsTr, toursDe, blogsDe };

const TOURS_BY_LOCALE = { es: toursEs, fr: toursFr, ru: toursRu, tr: toursTr, de: toursDe } as const;
const BLOGS_BY_LOCALE = { es: blogsEs, fr: blogsFr, ru: blogsRu, tr: blogsTr, de: blogsDe } as const;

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
  if (locale === "en") return tour;
  const translated = TOURS_BY_LOCALE[locale]?.[tour.slug];
  if (!translated) return tour;
  return {
    ...tour,
    title: translated.title,
    description: translated.description,
    included: translated.included,
    excluded: translated.excluded,
    seo_title: translated.seoTitle ?? tour.seo_title,
    seo_description: translated.seoDescription ?? tour.seo_description,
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
  if (locale === "en") return post;
  const translated = BLOGS_BY_LOCALE[locale]?.[post.slug];
  if (!translated) return post;
  return {
    ...post,
    title: translated.title,
    category: translated.category,
    excerpt: translated.excerpt,
    content: translated.content,
    seo_title: translated.seoTitle ?? post.seo_title,
    seo_description: translated.seoDescription ?? post.seo_description,
  };
}
