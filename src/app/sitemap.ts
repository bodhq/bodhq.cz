import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/rozvrh", "/vyvoj"].map((path) => ({ url: `https://www.bodhq.cz${path}` }));
}
