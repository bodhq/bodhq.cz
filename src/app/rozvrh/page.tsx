import Link from "next/link";
import { pageMetadata } from "@/content/metadata";
import { TimetablePreview } from "@/components/TimetablePreview";
import { links } from "@/content/site";

export const metadata = pageMetadata("/rozvrh");

export default function ScheduleExample() {
  return (
    <main id="content" className="shell example">
      <header className="section-intro">
        <div className="section-heading">
          <p className="eyebrow">Ukázková třída 1.LA</p>
          <h1>O 55 minut dřív domů?</h1>
        </div>
        <div className="section-summary">
          <p>
            Pátou hodinu má celá třída okno. Poslední hodinu tam přesunout nejde,
            učebna je obsazená. Co kdyby se nejdřív přesunula angličtina?
          </p>
          <a className="text-link" href={`${links.docs}/guides/planning/`}>
            Jak škola sestavuje rozvrh <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <TimetablePreview />
      <Link className="text-link" href="/#rozvrh">← Zpět k projektu</Link>
    </main>
  );
}
