// 2026-12-21: Sri Lanka country guidance citation corrected. Previously cited as "KK and Others (Sri Lanka: Tamil) CG [2021] UKUT 00245"; the reported case is KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC), promulgated 27 May 2021.
export type GlossaryTerm = {
  term: string;
  slug: string;
  definition: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Addendum report",
    slug: "addendum-report",
    definition:
      "A short supplementary report that updates an earlier country report, usually because conditions have changed or new questions have been raised. It refers back to the original rather than repeating it.",
  },
  {
    term: "Awami League",
    slug: "awami-league",
    definition:
      "Bangladeshi political party that governed under Sheikh Hasina until August 2024. Reports now assess the risk to its supporters and former officials under the changed balance of power, reversing the position that applied before the transition.",
  },
  {
    term: "BJP (Bharatiya Janata Party)",
    slug: "bjp",
    definition:
      "India's governing party, linked to the RSS and Hindutva politics. India reports note whether the appellant's home state is BJP-governed, as this often bears on how minorities are treated by local authorities.",
  },
  {
    term: "BNP (Bangladesh Nationalist Party)",
    slug: "bnp",
    definition:
      "Bangladesh's principal opposition party under the Awami League governments and a long-standing ally of Jamaat-e-Islami. Reports for BNP supporters address how their risk has changed since August 2024.",
  },
  {
    term: "CAA (Citizenship Amendment Act 2019)",
    slug: "caa",
    definition:
      "Indian law giving faster citizenship to non-Muslim migrants from Afghanistan, Bangladesh and Pakistan. Reports consider it together with the NRC when assessing the position of Muslims in Assam and other border areas.",
  },
  {
    term: "Caste",
    slug: "caste",
    definition:
      "The hereditary social hierarchy found in India and Nepal. Caste reports document how people of the appellant's caste are treated in their region and whether the harm is serious enough to amount to persecution.",
  },
  {
    term: "Country guidance case",
    slug: "country-guidance-case",
    definition:
      "An Upper Tribunal decision designated as authoritative on conditions for a particular country or profile, which tribunals follow unless strong evidence shows it is out of date. Among the countries covered here, only Sri Lanka has current country guidance.",
  },
  {
    term: "CPIN (Country Policy and Information Note)",
    slug: "cpin",
    definition:
      "Home Office guidance used by decision-makers on asylum claims. Reports often respond to a CPIN directly, pointing out where its sources are dated or where it does not address the appellant's particular profile.",
  },
  {
    term: "Dalit",
    slug: "dalit",
    definition:
      "Members of the communities at the bottom of the caste hierarchy in India and Nepal, formerly referred to as 'untouchables'. Reports address the exclusion and violence they face and whether they form a particular social group.",
  },
  {
    term: "Hindutva",
    slug: "hindutva",
    definition:
      "Hindu nationalist political ideology associated with the RSS and BJP. It is central to many India reports on Muslim and Christian appellants, particularly when internal relocation is argued.",
  },
  {
    term: "HJ (Iran) [2010] UKSC 31",
    slug: "hj-iran-2010",
    definition:
      "Supreme Court judgment holding that a gay person cannot be expected to conceal their sexuality to avoid persecution. LGBTQ+ reports are written to address the questions this test raises about life on return.",
  },
  {
    term: "Jamaat-e-Islami (Bangladesh)",
    slug: "jamaat-e-islami-bangladesh",
    definition:
      "Islamist party in Bangladesh, historically aligned with the BNP and targeted under Awami League rule. Reports for Jamaat-linked appellants assess what has changed for them since August 2024.",
  },
  {
    term: "Khalistan",
    slug: "khalistan",
    definition:
      "The movement for a separate Sikh state in Punjab. Reports on Sikh appellants assess the risk from actual or perceived Khalistan links, including activity in the UK.",
  },
  {
    // Previous term: "KK and Others [2021]" (slug kept so existing links still work)
    term: "KK and RS [2021]",
    slug: "kk-and-others-2021",
    definition:
      "KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC), the country guidance for Tamil appellants. Sri Lanka reports are structured around its risk categories, including LTTE links, prominent diaspora activism and giving evidence against the state.",
  },
  {
    term: "Letter of instruction",
    slug: "letter-of-instruction",
    definition:
      "The document from the instructing solicitor that sets out the questions the report must answer and lists the papers provided. A clear letter keeps the report focused on the issues in dispute.",
  },
  {
    term: "Lhotshampa",
    slug: "lhotshampa",
    definition:
      "Nepali-speaking people of southern Bhutan, around 100,000 of whom left for Nepal in the 1990s after losing citizenship. Most Bhutan reports concern this community.",
  },
  {
    term: "LTTE (Liberation Tigers of Tamil Eelam)",
    slug: "ltte",
    definition:
      "Tamil separatist armed group defeated in 2009. Actual or perceived links to the LTTE remain one of the main risk factors addressed in Sri Lanka reports.",
  },
  {
    term: "Maoists (Nepal)",
    slug: "maoist-nepal",
    definition:
      "The Communist Party of Nepal (Maoist), which led the 1996–2006 insurgency. Nepal reports deal with claims from people targeted by Maoists and from former combatants facing reprisals.",
  },
  {
    term: "Navtej Singh Johar v Union of India (2018)",
    slug: "navtej-singh-johar",
    definition:
      "Indian Supreme Court ruling that decriminalised same-sex conduct under section 377. India reports explain that social and family risks continue despite the change in the law.",
  },
  {
    term: "NRC (National Register of Citizens)",
    slug: "nrc",
    definition:
      "Indian citizenship register first compiled in Assam. Reports consider the risk of exclusion, detention or removal it creates for Muslim residents, alongside the CAA.",
  },
  {
    term: "Prior authority (Legal Aid)",
    slug: "prior-authority",
    definition:
      "Approval from the Legal Aid Agency needed before a report is commissioned in a legally aided case. The application normally includes the expert's CV, the proposed scope and a fee estimate.",
  },
  {
    term: "RSS (Rashtriya Swayamsevak Sangh)",
    slug: "rss",
    definition:
      "Hindu nationalist organisation regarded as the ideological parent of the BJP. Its presence across India is a key point in reports challenging internal relocation.",
  },
  {
    term: "Section 377",
    slug: "s377",
    definition:
      "Colonial-era penal provision criminalising same-sex conduct. It remains in force in Bangladesh, similar provisions apply in Sri Lanka, and India's equivalent was struck down in 2018.",
  },
  {
    term: "State protection",
    slug: "state-protection",
    definition:
      "Whether the authorities are willing and able to protect the appellant. In South Asian reports this usually means comparing the laws on paper with how police and courts actually respond.",
  },
  {
    term: "Tamil Eelam",
    slug: "tamil-eelam",
    definition:
      "The independent Tamil state in northern and eastern Sri Lanka sought by the LTTE and some diaspora groups. Advocacy for it is considered when assessing risk from UK activity.",
  },
  {
    term: "Well-founded fear",
    slug: "well-founded-fear",
    definition:
      "The Refugee Convention test: the fear must be genuinely held and objectively justified. Country reports supply the objective evidence the tribunal uses to decide the second part.",
  },
];
