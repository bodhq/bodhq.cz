import Link from "next/link";
import type { Metadata } from "next";
import { TimetablePreview } from "@/components/TimetablePreview";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Jak se zbavit okna v rozvrhu?",
  description: "Podívej se, jak může třída skončit o 55 minut dřív, a zkus si přesunout hodiny.",
  alternates: { canonical: "/rozvrh" },
};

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
