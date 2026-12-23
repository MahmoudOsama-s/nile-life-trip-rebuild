import { supabase } from "./supabase";
import type { Locale } from "./i18n";
import { localizeBlog } from "./content-es";

export type BlogPost = {
  id: number;
  created_at: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string | null;
  image: string | null;
  read_time: string;
  tour_slug: string | null;
  published: boolean;
  seo_title: string | null;
  seo_description: string | null;
};

export async function getPublishedPosts(locale: Locale = "en"): Promise<BlogPost[]> {
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  return (data ?? []).map((post) => localizeBlog(locale, post));
}

export async function getPostBySlug(slug: string, locale: Locale = "en"): Promise<BlogPost | null> {
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  return data ? localizeBlog(locale, data) : data;
}
