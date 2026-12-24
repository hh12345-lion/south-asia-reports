import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { FAQSection } from "@/components/ui/FAQSection";
import { faqSchema, homepageGraph, websiteSchema } from "@/lib/schema";
import { countries } from "@/data/countries";
import { PRIMARY_CTA } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
// Previously the hero used "@/public/images/almanac-plate-delta.webp" (an abstract survey plate).
import deltaPlate from "@/public/images/hero-river-delta.webp";

export const metadata = createMetadata({
  // Previous title: "South Asia Expert Reports | Country Condition Reports"
  title: "South Asia Country Expert Reports for Asylum Appeals",
  // Previous description: "South Asia expert reports for asylum appeals: Bangladesh, India, Sri Lanka, Nepal, and Bhutan. FTT/UT tribunals, CPINs, and Legal Aid."
  description:
    "Country expert reports for asylum appeals involving Bangladesh, India, Sri Lanka, Nepal and Bhutan: independent evidence for the First-tier and Upper Tribunal.",
  path: "/",
});

const facts = [
  { term: "Forums", detail: "First-tier Tribunal (IAC) and Upper Tribunal" },
  { term: "Funding", detail: "LAA prior authority, or a fixed private fee" },
  // Replaced 23 Dec 2026: { term: "Duty", detail: "Practice Direction para 10 — duty is to the tribunal" },
  { term: "Duty", detail: "Practice Direction, section 9 — duty is to the tribunal" },
];

const canDo = [
  "Set out risk for this profile, in this district, at the date of hearing.",
  "Answer a CPIN passage with sourced material it omitted or that has been overtaken.",
  "Test internal relocation on the facts, not as a map exercise.",
];

// Added 2026-12-21
const homeFaqs = [
  {
    question: "What is a country expert report in an asylum appeal?",
    answer:
      "Independent written evidence on conditions in the appellant's country, prepared for the tribunal. It applies the country evidence to the appellant's profile and home area and answers the points in the refusal letter. The expert's duty is to the tribunal, not to the party paying.",
  },
  {
    question: "Which countries do you cover?",
    answer:
      "Bangladesh, India, Sri Lanka, Nepal and Bhutan, including political, religious minority, caste, ethnic, sexual orientation and gender-based claims, and questions of internal relocation and risk on return.",
  },
  {
    question: "Who instructs a country expert report?",
    answer:
      "Usually the appellant's solicitor or counsel, either privately funded or with prior authority from the Legal Aid Agency. Send the refusal letter, the appellant's statement, the questions for the expert and the hearing date.",
  },
];

const cannotDo = [
  "Decide credibility. That is for the judge.",
  "Advise on the law of the forum, or write to a conclusion supplied in the papers.",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[homepageGraph(), websiteSchema(), faqSchema(homeFaqs)]} />

      <main id="main">
        <section className="border-b border-rule">
          <div className="grid lg:grid-cols-2">
            <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
              <span className="kicker">asylum tribunals</span>
              <h1 className="mt-4 text-balance font-display text-[2.2rem] leading-[1.05] text-ink sm:text-[2.8rem] lg:text-[3.2rem]">
                Country evidence for South Asian appeals
              </h1>
              <p className="measure mt-5 text-[17px] leading-relaxed text-body">
                {/* Previous: "Four of these five countries have no current designated country guidance — the CPIN stands unless something answers it." (older country guidance exists for some issues, e.g. India) */}
                Independent reports on Bangladesh, India, Sri Lanka, Nepal and Bhutan, written for
                counsel. For most of these countries there is little or no current country guidance —
                the CPIN stands unless something answers it.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#lodge"
                  className="inline-flex min-h-[50px] items-center justify-center bg-indigo px-7 font-medium text-paper hover:bg-indigo-deep"
                >
                  {PRIMARY_CTA}
                </a>
                <Link
                  href="/south-asia-asylum-explained"
                  className="inline-flex min-h-[50px] items-center justify-center border border-ink/20 px-7 font-medium text-ink hover:border-ink"
                >
                  Read the guide
                </Link>
              </div>
            </div>
            <figure className="min-h-[220px] border-t border-rule bg-oat lg:border-l lg:border-t-0">
              <Image
                src={deltaPlate}
                alt="Aerial view of a river delta meeting the ocean"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
        </section>

        <section className="grid border-b border-rule sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.term} className="border-b border-rule px-4 py-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-6 lg:px-8">
              <p className="kicker">{fact.term}</p>
              <p className="mt-2 text-[15px] leading-snug text-ink">{fact.detail}</p>
            </div>
          ))}
        </section>

        <section className="border-b border-rule px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <span className="kicker">Coverage</span>
          <h2 className="mt-3 font-display text-[1.7rem] text-ink">Five countries. One sheet of facts.</h2>
          <ul className="mt-8 divide-y divide-rule border-y border-rule">
            {countries.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/countries/${c.slug}`}
                  className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)_10rem] sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-lg text-ink">{c.title}</span>
                  <span className="text-[14.5px] text-ink-soft">{c.keyProfiles}</span>
                  <span className="text-[13.5px] text-indigo sm:text-right">
                    {c.countryGuidance === "No current CG" ? "No country guidance" : c.countryGuidance}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid border-b border-rule md:grid-cols-2">
          <div className="border-b border-rule px-4 py-12 sm:px-6 md:border-b-0 md:border-r lg:px-10">
            <h2 className="font-display text-xl text-ink">What a report can do</h2>
            <ul className="mt-5 space-y-3">
              {canDo.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-body">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 flex-none bg-indigo" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="px-4 py-12 sm:px-6 lg:px-10">
            <h2 className="font-display text-xl text-ink">What it cannot</h2>
            <ul className="mt-5 space-y-3">
              {cannotDo.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 flex-none bg-rule" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Added 2026-12-21 */}
        <section className="border-b border-rule px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <span className="kicker">Country expert reports</span>
          <h2 className="mt-3 font-display text-[1.7rem] text-ink">What a country expert report is for</h2>
          <div className="measure mt-5 space-y-4 text-[16px] leading-relaxed text-body">
            <p>
              In an asylum appeal the tribunal has to decide what would happen to the appellant if they were returned.
              The Home Office relies on its Country Policy and Information Notes and, where one exists, on country
              guidance from the Upper Tribunal. A country expert report gives the tribunal independent, sourced
              evidence on the conditions that matter for this appellant: their political or religious profile, their
              ethnicity or caste, their home district, and what has changed since the published material was written.
            </p>
            <p>
              We prepare reports on{" "}
              <Link href="/countries/bangladesh" className="text-ochre hover:underline">Bangladesh</Link>,{" "}
              <Link href="/countries/india" className="text-ochre hover:underline">India</Link>,{" "}
              <Link href="/countries/sri-lanka" className="text-ochre hover:underline">Sri Lanka</Link>,{" "}
              <Link href="/countries/nepal" className="text-ochre hover:underline">Nepal</Link> and{" "}
              <Link href="/countries/bhutan" className="text-ochre hover:underline">Bhutan</Link>. Typical
              instructions involve party-political risk in Bangladesh since August 2024, religious minorities and
              internal relocation in India, Tamil and diaspora activity under the Sri Lanka country guidance, caste
              and ethnic claims in Nepal, and the citizenship of Nepali-speaking Lhotshampa from southern Bhutan.
            </p>
            <p>
              Each report answers the questions in the instructions, cites its sources, separates fact from opinion,
              and says plainly where the evidence is thin. It does not decide credibility or argue the case: that is
              for the judge and for counsel.{" "}
              <Link href="/how-to-instruct" className="text-ochre hover:underline">How to instruct a report</Link>.
            </p>
          </div>
          <FAQSection faqs={homeFaqs} title="Country Expert Reports: Frequently Asked Questions" />
        </section>

        <section id="lodge" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
          <span className="kicker">Lodge a case</span>
          <h2 className="mt-3 font-display text-[1.7rem] text-ink">Five fields. One working day.</h2>
          <p className="measure mt-3 text-[16px] text-body">
            If a report will not help this appeal, we will tell you that rather than take the work.
          </p>
          <div className="mt-8 max-w-2xl">
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
