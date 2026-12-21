import type { MetadataRoute } from "next";
import { supabase } from "./lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.nilelifetrip.com";

  const { data: tours } = await supabase.from("tours").select("slug");
  const { data: posts } = await supabase.from("blog_posts").select("slug").eq("published", true);

  const tourUrls =
    tours?.map((tour) => ({
      url: `${baseUrl}/tours/${tour.slug}`,
      lastModified: new Date(),
    })) ?? [];

  const postUrls =
    posts?.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(),
    })) ?? [];

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/tours`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    { url: `${baseUrl}/gallery`, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    ...tourUrls,
    ...postUrls,
  ];
}
