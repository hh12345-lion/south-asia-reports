import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { CardGrid } from "@/components/ui/CardGrid";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { JsonLd } from "@/components/ui/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { servicesPageGraph } from "@/lib/schema";
import { FAQSection } from "@/components/ui/FAQSection";

// Added 2026-12-21
const serviceFaqs = [
  {
    question: "What is a country expert report?",
    answer:
      "A country expert report is independent written evidence on conditions in the appellant's country of origin, prepared for an asylum or human rights appeal. It applies the country evidence to the appellant's own profile and home area, and the author's duty is to the tribunal.",
  },
  {
    question: "Can a country expert report be funded by Legal Aid?",
    answer:
      "Yes, where the case is legally aided the solicitor can seek prior authority from the Legal Aid Agency for the cost of the report. Privately funded reports are quoted as a fixed fee for the agreed scope.",
  },
  {
    question: "How long does a country expert report take?",
    answer:
      "It depends on the countries and questions involved and on the hearing date. Tell us the deadline when you instruct, and we will confirm whether it can be met before the work is accepted.",
  },
];
import { services } from "@/data/services";

export const metadata = createMetadata({
  // Previous title: "South Asia Expert Report Services | Country Condition Reports"
  title: "Country Expert Report Services | South Asia Reports",
  description:
    "Eight specialist South Asia expert report services: Bangladesh, India, Sri Lanka, Nepal/Bhutan country reports, CPIN challenge, internal relocation, post-August 2024 Bangladesh, and oral evidence.",
  path: "/services",
});

export default function ServicesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Services" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={serviceFaqs} />
      <JsonLd
        data={servicesPageGraph(
          services.map((s) => ({ id: s.id, name: s.title, description: s.description }))
        )}
      />
      <PageShell
        title="South Asia Expert Report Services"
        subtitle="Practice Direction compliant country condition reports for all major South Asian asylum profiles."
        breadcrumbs={crumbs}
      >
        <p className="mb-8 text-body leading-relaxed">
          South Asia Reports provides eight specialist expert report services for immigration counsel, law firms,
          and Legal Aid practitioners. All reports are prepared by qualified South Asia country experts with current CPIN
          knowledge, country guidance expertise, and field research experience across Bangladesh, India, Sri Lanka,
          Nepal, and Bhutan.
        </p>
        <p className="mb-8 text-body leading-relaxed">
          Every report is written for a specific appeal. It starts from the refusal letter and the questions in the
          instructions, applies the country evidence to the appellant&apos;s own profile and home district, and deals
          directly with any Country Policy and Information Note or country guidance the Home Office relies on. Reports
          follow the tribunal&apos;s practice direction on expert evidence: the expert&apos;s duty is to the tribunal,
          sources are cited, and the limits of the evidence are stated.
        </p>
        <CardGrid
          items={services.map((s) => ({
            id: s.id,
            title: s.title,
            description: s.description,
            href: `/services/${s.id}`,
          }))}
        />
        <p className="mt-8 text-body">
          Questions about instructing an expert report? See{" "}
          <Link href="/how-to-instruct" className="font-semibold text-ochre hover:underline">
            how to instruct
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-ochre hover:underline">
            instruct a report
          </Link>
          .
        </p>
        <FAQSection faqs={serviceFaqs} title="Country Expert Reports: Frequently Asked Questions" />
      </PageShell>
    </>
  );
}
