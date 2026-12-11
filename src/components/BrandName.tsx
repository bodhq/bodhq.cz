import brandMark from "@/assets/brand-mark.json";

export function BrandName() {
  return <span className="brand-name" role="img" aria-label="bod" dangerouslySetInnerHTML={{ __html: brandMark.svg }} />;
}
