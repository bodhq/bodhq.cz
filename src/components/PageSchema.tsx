import { pages, siteUrl } from "@/content/metadata";

export function PageSchema({ path }: { path: Exclude<keyof typeof pages, "/"> }) {
  const page = pages[path];
  const url = new URL(path, siteUrl).href;
  const name = page.title.replace(/ \| bod$/, "");
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url,
    inLanguage: "cs",
    description: page.description,
    image: new URL(page.image, siteUrl).href,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "bod", item: siteUrl.href },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
