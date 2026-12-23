import type { MetadataRoute } from "next";
import { supabase } from "./lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.nilelifetrip.com";

  const { data: tours } = await supabase.from("tours").select("slug");
  const { data: posts } = await supabase.from("blog_posts").select("slug").eq("published", true);

  // Every public path exists in English (unprefixed), Spanish (/es),
  // French (/fr), Russian (/ru), Turkish (/tr) and German (/de),
  // cross-linked with hreflang alternates.
  const entry = (path: string): MetadataRoute.Sitemap => {
    const en = path === "/" ? baseUrl : `${baseUrl}${path}`;
    const es = path === "/" ? `${baseUrl}/es` : `${baseUrl}/es${path}`;
    const fr = path === "/" ? `${baseUrl}/fr` : `${baseUrl}/fr${path}`;
    const ru = path === "/" ? `${baseUrl}/ru` : `${baseUrl}/ru${path}`;
    const tr = path === "/" ? `${baseUrl}/tr` : `${baseUrl}/tr${path}`;
    const de = path === "/" ? `${baseUrl}/de` : `${baseUrl}/de${path}`;
    const languages = { en, es, fr, ru, tr, de, "x-default": en };
    return [
      { url: en, lastModified: new Date(), alternates: { languages } },
      { url: es, lastModified: new Date(), alternates: { languages } },
      { url: fr, lastModified: new Date(), alternates: { languages } },
      { url: ru, lastModified: new Date(), alternates: { languages } },
      { url: tr, lastModified: new Date(), alternates: { languages } },
      { url: de, lastModified: new Date(), alternates: { languages } },
    ];
  };

  return [
    ...entry("/"),
    ...entry("/tours"),
    ...entry("/about"),
    ...entry("/contact"),
    ...entry("/gallery"),
    ...entry("/blog"),
    ...(tours ?? []).flatMap((tour) => entry(`/tours/${tour.slug}`)),
    ...(posts ?? []).flatMap((post) => entry(`/blog/${post.slug}`)),
  ];
}
