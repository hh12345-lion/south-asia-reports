// 2026-12-21: Sri Lanka country guidance citation corrected. Previously cited as "KK and Others (Sri Lanka: Tamil) CG [2021] UKUT 00245"; the reported case is KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC), promulgated 27 May 2021.
import type { FAQ } from "@/lib/schema";

export type Country = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  content: string[];
  faqs: FAQ[];
  relatedProfiles: string[];
  claimVolume: string;
  keyProfiles: string;
  countryGuidance: string;
};

export const countries: Country[] = [
  {
    slug: "bangladesh",
    title: "Bangladesh",
    // Previous metaTitle: "Bangladesh Country Condition Report | South Asia Reports"
    metaTitle: "Bangladesh Asylum Country Expert Report | South Asia Reports",
    metaDescription:
      "Bangladesh country condition reports for asylum appeals: post-August 2024 politics, BNP, Jamaat and Awami League profiles, Hindu minorities, LGBTQ+ and acid violence.",
    h1: "Bangladesh Country Condition Reports",
    claimVolume: "High",
    keyProfiles: "Party politics, Hindu minority, LGBTQ+, gender violence",
    countryGuidance: "No current CG",
    content: [
      // Previous opening (ranking claim not verified): "Bangladesh is one of the largest sources of South Asian asylum appeals, second only to Pakistan. ..."
      "Bangladesh is one of the largest sources of South Asian asylum appeals in the UK. Our Bangladesh reports most often deal with party-political risk, the treatment of Hindu and other religious minorities, LGBTQ+ claims under section 377 of the Penal Code, and violence against women including acid attacks.",
      "Every Bangladesh report now has to address the change of government in August 2024, when Sheikh Hasina left the country after mass student-led protests. The report explains how this affects the appellant's specific affiliation: some Awami League supporters now face more risk than before, while some BNP and Jamaat supporters may face arguments that their circumstances have changed. Because the situation is still developing, reports are dated as near to the hearing as possible.",
      "For minority and LGBTQ+ claims, the report looks at the appellant's district and community, including land disputes and communal attacks against Hindus, and explains how the availability of police protection depends on who holds local political power.",
      // Added 2026-12-21 ("bangladesh asylum")
      "Bangladesh asylum claims most often turn on three questions: whether the appellant's political, religious or personal profile puts them at risk, whether the authorities would protect them, and whether they could safely live in another part of the country. The report addresses each question for the appellant's own profile and home district, using dated sources, so that the tribunal can see what the evidence says about the position now rather than several years ago.",
    ],
    faqs: [
      {
        question: "What should a Bangladesh country report cover after August 2024?",
        answer:
          "The current position of the appellant's party or group, how police and local power structures have shifted since the transition, conditions in the home district, and an explanation of where older country material no longer applies.",
      },
      {
        question: "What kinds of Bangladesh asylum claims do reports cover?",
        answer:
          "Political claims involving the Awami League, BNP and Jamaat, claims by Hindu and other religious minorities, claims based on sexual orientation, gender-based violence, and claims by journalists and human rights defenders.",
      },
      {
        question: "Can a Bangladesh report address a Hindu minority claim?",
        answer:
          "Yes. It covers communal violence, land disputes and attacks during political upheaval, and assesses protection at district level, since it varies with local political control.",
      },
    ],
    relatedProfiles: [
      "political-persecution-south-asia",
      "religious-minority-persecution",
      "lgbtq-south-asia",
      "journalists-human-rights-defenders",
    ],
  },
  {
    slug: "india",
    title: "India",
    // Previous metaTitle: "India Country Condition Report | South Asia Reports"
    metaTitle: "India Asylum Country Expert Report | South Asia Reports",
    metaDescription:
      "India country condition reports for asylum appeals: Muslim and Christian minorities, Sikh claims, Dalits, CAA/NRC, dissidents and internal relocation.",
    h1: "India Country Condition Reports",
    claimVolume: "Growing",
    keyProfiles: "Muslim and Sikh minorities, Dalits, dissidents",
    countryGuidance: "No current CG",
    content: [
      "Indian appeals are increasing, and the reports we prepare cover a wide range: Muslims targeted by Hindutva and RSS-linked groups, Sikhs with perceived Khalistan links, Christians, political dissidents, Dalits, and people affected by the Citizenship Amendment Act and the National Register of Citizens.",
      "For Muslim appellants the report documents the risks that matter in practice, such as mob violence, uneven application of the law and the effect of national political rhetoric, and pays particular attention to whether the appellant is visibly Muslim and which state they come from.",
      "Most Indian refusals argue that the appellant could move to another city. The report addresses this directly, assessing whether the groups feared operate nationally, how the appellant might be identified, and whether relocation would be unduly harsh for someone in their position.",
    ],
    faqs: [
      {
        question: "Is India treated as a safe country of return?",
        answer:
          "No. India is not designated as safe in asylum law and each claim is decided on its facts. Although India has functioning courts, protection for some minorities is uneven, particularly in BJP-governed states, and the report addresses that for the appellant's profile.",
      },
      {
        question: "What does an India report need from the appellant?",
        answer:
          "Their state and town of origin, religion or caste, details and dates of any incidents, any police complaints, and the relocation areas named in the refusal letter.",
      },
    ],
    relatedProfiles: [
      "religious-minority-persecution",
      "caste-discrimination",
      "political-persecution-south-asia",
      "lgbtq-south-asia",
    ],
  },
  {
    slug: "sri-lanka",
    title: "Sri Lanka",
    // Previous metaTitle: "Sri Lanka Country Condition Report | KK [2021] | South Asia Reports"
    metaTitle: "Sri Lanka Country Expert Report | Tamil Asylum & KK [2021]",
    metaDescription:
      "Sri Lanka country condition reports for asylum appeals applying KK [2021] UKUT 130: Tamil and LTTE profiles, UK diaspora activity, opposition and HRDs.",
    h1: "Sri Lanka Country Condition Reports",
    claimVolume: "Significant",
    keyProfiles: "Tamil and LTTE-linked, diaspora activists",
    countryGuidance: "KK [2021] UKUT 130",
    content: [
      "Sri Lanka reports are anchored in KK and RS (Sur place activities: risk) Sri Lanka CG [2021] UKUT 130 (IAC), which remains the leading country guidance for Tamil appellants. Reports also cover political opposition, human rights defenders and the effects of Sinhalese Buddhist nationalism.",
      "The core of most Sri Lanka reports is a profile assessment: whether the appellant has actual or perceived LTTE links, has been a prominent diaspora activist, or has given evidence against the state, and how the current security situation affects people with that history.",
      "Where the appellant has been active in the UK, the report examines what they did, such as attending demonstrations, fundraising or holding roles in Tamil organisations, and whether that activity is likely to be known to the Sri Lankan authorities.",
      // Added 2026-12-21 ("sri lanka persecution")
      "KK and RS updated the earlier Sri Lanka guidance in GJ and Others (post-civil war: returnees) Sri Lanka CG [2013] UKUT 319 (IAC). A report explains how the current guidance applies to the appellant, and whether there is evidence that conditions have changed since it was decided, which is particularly important given the time that has passed since 2021.",
      "Claims of persecution in Sri Lanka are not limited to Tamils. Reports also deal with journalists, human rights defenders, political opponents and Muslims, and with the risk at the airport and after return for people the authorities may already know about.",
    ],
    faqs: [
      {
        question: "How does a Sri Lanka report use KK [2021]?",
        answer:
          "It sets out the risk categories in KK and explains, with evidence, which of them the appellant may fall within and why.",
      },
      {
        question: "Who is at risk of persecution in Sri Lanka?",
        answer:
          "The country guidance focuses on people perceived as a threat to the state, such as those with actual or perceived LTTE links and prominent diaspora activists. Reports also address journalists, human rights defenders and political opponents, applying the guidance to the appellant's own history.",
      },
      {
        question: "What evidence of UK activity should be sent?",
        answer:
          "Photographs from events, social media posts, records of roles in Tamil organisations and any media coverage, all with dates, so the report can assess visibility.",
      },
    ],
    relatedProfiles: [
      "diaspora-activity-risk-on-return",
      "political-persecution-south-asia",
      "journalists-human-rights-defenders",
      "failed-asylum-seekers-return",
    ],
  },
  {
    slug: "nepal",
    title: "Nepal",
    // Previous metaTitle: "Nepal Country Condition Report | South Asia Reports"
    metaTitle: "Nepal Asylum Country Expert Report | South Asia Reports",
    metaDescription:
      "Nepal country condition reports for asylum appeals: Maoist-linked claims, Dalit caste discrimination, Madhesi, Tharu and Janajati minorities, journalists.",
    h1: "Nepal Country Condition Reports",
    claimVolume: "Moderate",
    keyProfiles: "Maoist-linked, Dalits, Madhesi and Janajati",
    countryGuidance: "No current CG",
    content: [
      "There is no current Upper Tribunal country guidance on Nepal, so the tribunal has no binding starting point and depends on the country evidence put before it. A well-sourced report therefore carries more weight in Nepali cases than in many others.",
      "Nepal reports cover claims connected to the Maoist conflict, from people targeted by Maoists during the insurgency and from former combatants facing reprisals. They also cover caste discrimination against Dalits, discrimination against Madhesi, Tharu and Janajati communities, and risks to journalists and human rights defenders.",
      "Each report is focused on the appellant's region, ethnicity and caste, because conditions in Nepal vary considerably between the hills, the Terai and the Kathmandu valley.",
    ],
    faqs: [
      {
        question: "Why does a Nepal report carry particular weight?",
        answer:
          "Without country guidance, the tribunal decides risk on the evidence in front of it. A detailed, sourced report is often the most authoritative material available.",
      },
      {
        question: "What kinds of Nepal claims do reports cover?",
        answer:
          "Maoist-related claims on both sides of the conflict, Dalit caste discrimination, Madhesi, Tharu and Janajati minority claims, and claims by journalists and human rights defenders.",
      },
    ],
    relatedProfiles: [
      "caste-discrimination",
      "political-persecution-south-asia",
      "journalists-human-rights-defenders",
      "women-gender-based-violence",
    ],
  },
  {
    slug: "bhutan",
    title: "Bhutan",
    // Previous metaTitle: "Bhutan Country Condition Report | South Asia Reports"
    metaTitle: "Bhutan Country Expert Report: Lhotshampa & Refugees",
    // Previous metaDescription: "Bhutan country condition reports for asylum appeals: Lhotshampa Nepali-speaking minority, loss of citizenship, political dissidents and return risk."
    metaDescription:
      "Bhutan country expert reports for asylum appeals: Lhotshampa citizenship, the 1988 census categories, Bhutanese refugees in Nepal, statelessness and return risk.",
    h1: "Bhutan Country Condition Reports",
    claimVolume: "Low",
    keyProfiles: "Lhotshampa, political dissidents",
    countryGuidance: "No current CG",
    content: [
      "Bhutanese appeals are rare, and public country information on Bhutan is limited. Reports therefore draw together the scattered sources that exist and explain clearly how much weight each can bear.",
      "Most Bhutan reports concern the Lhotshampa, the Nepali-speaking community of whom around 100,000 left for Nepal in the 1990s after losing citizenship under Bhutan's nationality laws. Reports address continuing discrimination against Nepali speakers who remained, and the position of people displaced to Nepal who fear being returned to Bhutan.",
      "Reports also cover political dissidents and religious minority claims, and explain how Bhutan's political system affects the protection available to people with those profiles.",
      // Added 2026-12-21 (searches: "bhutan refugees", "bhutan citizenship", "bhutan south", "bhutan category").
      // Sources: Human Rights Watch, "Last Hope" (2007); Wikipedia, Lhotshampa people.
      "Citizenship laws. Many ethnic Nepalis in southern Bhutan became eligible for citizenship under the Nationality Law of 1958. The Citizenship Act of 1977 lengthened the residence requirements and added knowledge of Dzongkha and Bhutanese history. The Citizenship Act of 1985 limited citizenship by registration to people who could show they had been permanently domiciled in Bhutan on or before 31 December 1958.",
      "The 1988 census. The census carried out in southern Bhutan from 1988 required documents, such as tax receipts, proving residence in 1958. People who could not produce them were placed in categories such as non-nationals or returned migrants, even where they already held citizenship cards. In 1989 a royal decree required all citizens to observe the driglam namzha code of dress and etiquette, and Nepali was removed from the curriculum in southern schools.",
      "Bhutanese refugees in Nepal. From 1990 large numbers of ethnic Nepalis were forced to leave, and more than 100,000 people ended up in refugee camps in eastern Nepal, assisted by UNHCR from 1992. In 2007 Human Rights Watch reported more than 106,000 refugees in seven camps. Third-country resettlement began in 2007, mainly to the United States, Canada and Australia, with smaller numbers to the UK and other European countries.",
      "What this means for an asylum claim. Bhutanese claims today usually involve one of three situations: Nepali speakers who remained in Bhutan and face problems with documents and civil registration, people who left and cannot prove their nationality, and the question of whether Bhutan would readmit someone at all. The report sets out the documentary position and the evidence on readmission; whether the appellant is stateless or a national is for the tribunal to decide.",
    ],
    faqs: [
      {
        question: "What is the background to Lhotshampa claims?",
        answer:
          "In the 1990s around 100,000 Nepali-speaking Lhotshampa left Bhutan for Nepal after being stripped of citizenship. Current claims involve discrimination against those who stayed and the risks facing those who would be returned.",
      },
      {
        question: "Why did the Lhotshampa lose Bhutanese citizenship?",
        answer:
          "Under the Citizenship Act 1985 and the census that began in 1988, people in southern Bhutan had to prove residence in 1958. Many could not produce the required documents and were classified as non-nationals, even where they held citizenship cards.",
      },
      {
        question: "Where did the Bhutanese refugees go?",
        answer:
          "From the early 1990s more than 100,000 went to UNHCR-assisted camps in eastern Nepal. From 2007 most were resettled in third countries, mainly the United States, Canada and Australia, with smaller numbers in the UK and other European countries.",
      },
      {
        question: "Can a report be prepared when information on Bhutan is scarce?",
        answer:
          "Yes. The report sets out the sources available, explains their limits, and states its conclusions with appropriate caution so the tribunal can weigh them.",
      },
    ],
    relatedProfiles: [
      "religious-minority-persecution",
      "political-persecution-south-asia",
      "failed-asylum-seekers-return",
    ],
  },
];

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
