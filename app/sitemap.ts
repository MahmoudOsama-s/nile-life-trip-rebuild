import type { MetadataRoute } from "next";
import { supabase } from "./lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://nilelifetrip.com";

  const { data: tours } = await supabase.from("tours").select("slug");

  const tourUrls =
    tours?.map((tour) => ({
      url: `${baseUrl}/tours/${tour.slug}`,
      lastModified: new Date(),
    })) ?? [];

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/tours`, lastModified: new Date() },
    { url: `${baseUrl}/cruises`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
    ...tourUrls,
  ];
}
