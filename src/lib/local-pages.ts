/**
 * Content for the admissions page and the local landing pages.
 *
 * One source of truth: the React page (LocalLandingPage.tsx) renders this
 * content for visitors, and the build (seo-routes.ts) turns the same content
 * into crawler-visible HTML and FAQ structured data. Keep it plain TypeScript
 * (no imports) so the Vite config can load it at build time.
 *
 * Only use facts the school has confirmed (website, MASTER.md). No fees,
 * no ratings, no claims we can't back up.
 */

export interface LocalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LocalFaq {
  q: string;
  a: string;
}

export interface LocalPage {
  path: string;
  /** <title> and og:title */
  title: string;
  /** meta description, about 150 characters */
  description: string;
  /** small label above the H1 */
  eyebrow: string;
  h1: string;
  intro: string;
  sections: LocalSection[];
  faqs: LocalFaq[];
  /** links to the other local pages, shown at the bottom */
  related: { label: string; path: string }[];
}

export const SCHOOL_FACTS = {
  name: "Aspen Montessori House",
  founded: "2016",
  founders: ["Jyothi Mohite", "Vani Dhanashri"],
  phoneDisplay: "+91 70320 00862",
  phoneTel: "+917032000862",
  whatsapp: "917032000862",
  address:
    "Lanco Hills Private Rd, Sai Vaibhav Layout, Chitrapuri Colony, Manikonda, Hyderabad, Telangana 500089",
  mapsUrl: "https://maps.app.goo.gl/AgRLa3BbKTZxHKe58",
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfcaQiQ0bQcrYsAimGdg6TJGbZKS5RMev5Jy8cmb58be8Z_Mg/viewform?usp=dialog",
} as const;

const PROGRAMS_BULLETS = [
  "Toddlers, ages 1.5 to 2.5 years: 9:00 AM to 12:30 PM",
  "Pre-Primary (Montessori 1, 2 and 3), ages 3 to 5+ years: M1 and M2 Shift 1 9:00 AM to 12:30 PM, Shift 2 11:30 AM to 3:00 PM; M3 9:00 AM to 3:00 PM",
  "Daycare, ages 1.5 to 6 years: 9:00 AM to 5:30 PM",
];

const ADMISSION_STEPS = [
  "Schedule a visit: tour the campus, see the classrooms and meet the teachers.",
  "Submit the application form with your child's details and preferred programme.",
  "Meet and interact: your child spends a trial session with our guides.",
  "Welcome to Aspen: receive the admission letter and begin onboarding.",
];

const FAQ_LOCATION: LocalFaq = {
  q: "Where is Aspen Montessori House?",
  a: `On Lanco Hills Private Road, Sai Vaibhav Layout, Chitrapuri Colony, Manikonda, Hyderabad, Telangana 500089.`,
};

const FAQ_TRANSPORT: LocalFaq = {
  q: "Do you provide school transport?",
  a: "Yes. Aspen has run its own transport since 2017, covering the main areas around Manikonda and Lanco Hills.",
};

const FAQ_FEES: LocalFaq = {
  q: "What are the fees?",
  a: "Fees depend on the programme and timings. We share the full fee details when you visit the school or message us on WhatsApp at +91 70320 00862.",
};

export const localPages: LocalPage[] = [
  {
    path: "/admissions",
    title: "Admissions 2027–28 – Aspen Montessori House, Manikonda, Hyderabad",
    description:
      "Admissions are open for Toddlers, Pre-Primary and Daycare at Aspen Montessori House, Manikonda. Book a school visit or WhatsApp +91 70320 00862.",
    eyebrow: "Admissions open",
    h1: "Admissions at Aspen Montessori House, Manikonda",
    intro:
      "Admissions for 2027–28 are open for Toddlers, Pre-Primary and Daycare, for children aged 1.5 to 6 years. We take admissions all year, so you can visit us whenever it suits your family.",
    sections: [
      { heading: "How admission works", bullets: ADMISSION_STEPS },
      { heading: "Programmes and timings", bullets: PROGRAMS_BULLETS },
      {
        heading: "Why families choose Aspen",
        bullets: [
          "Authentic Montessori in a carefully prepared, mixed-age classroom",
          "A 1:7 adult-to-child ratio, so every child gets personal attention",
          "An all-women teaching team with long tenure",
          "Founded in 2016 by Jyothi Mohite and Vani Dhanashri; ten batches have graduated",
          "Our own school transport since 2017",
        ],
      },
    ],
    faqs: [
      {
        q: "When are admissions open at Aspen Montessori House?",
        a: "Admissions are open all year. Admissions for the 2027–28 academic year are open now for Toddlers, Pre-Primary and Daycare.",
      },
      {
        q: "What age does my child need to be?",
        a: "Toddlers is for ages 1.5 to 2.5 years, Pre-Primary for 3 to 5+ years, and Daycare for 1.5 to 6 years.",
      },
      {
        q: "What is the admission process?",
        a: "Schedule a visit, submit the application form, bring your child for a trial session with our guides, then receive the admission letter and begin onboarding.",
      },
      FAQ_FEES,
      FAQ_TRANSPORT,
      FAQ_LOCATION,
    ],
    related: [
      { label: "Preschool in Manikonda", path: "/preschool-in-manikonda" },
      { label: "Daycare in Manikonda", path: "/daycare-in-manikonda" },
      { label: "Montessori school in Manikonda", path: "/montessori-school-in-manikonda" },
    ],
  },
  {
    path: "/preschool-in-manikonda",
    title: "Preschool in Manikonda, Hyderabad – Aspen Montessori House",
    description:
      "A Montessori preschool and play school in Manikonda, near Lanco Hills, for ages 1.5 to 6. Toddlers and Pre-Primary (M1–M3) since 2016. Book a visit.",
    eyebrow: "Preschool in Manikonda",
    h1: "A Montessori preschool in Manikonda, near Lanco Hills",
    intro:
      "Aspen Montessori House is a preschool in Manikonda, Hyderabad, on Lanco Hills Private Road in Chitrapuri Colony. Since 2016 we have welcomed children from 1.5 years into a calm Montessori classroom where they learn by doing, at their own pace.",
    sections: [
      {
        heading: "Toddlers: ages 1.5 to 2.5",
        paragraphs: [
          "A gentle first school experience from 9:00 AM to 12:30 PM. Sensory play, music and movement, early language and guided play with other children help toddlers settle in and grow in independence.",
        ],
      },
      {
        heading: "Pre-Primary: Montessori 1, 2 and 3, ages 3 to 5+",
        paragraphs: [
          "Children work with authentic Montessori materials across the five Montessori areas: Exercises of Practical Life, Sensorial, Arithmetic, Language and Cultural studies. They move from early exploration to reading, writing and number work, ready for big school.",
        ],
        bullets: [
          "M1 and M2: Shift 1 9:00 AM to 12:30 PM, Shift 2 11:30 AM to 3:00 PM",
          "M3: 9:00 AM to 3:00 PM",
        ],
      },
      {
        heading: "A play school near Lanco Hills",
        paragraphs: [
          "Families from Lanco Hills, Chitrapuri Colony and the rest of Manikonda choose Aspen for its small, unhurried classrooms and its 1:7 adult-to-child ratio. Our all-women teaching team has looked after ten graduating batches, and our own transport has covered the area since 2017.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a Montessori preschool in Manikonda?",
        a: "Yes. Aspen Montessori House is a Montessori preschool and daycare on Lanco Hills Private Road, Chitrapuri Colony, Manikonda, founded in 2016.",
      },
      {
        q: "From what age can my child join the preschool?",
        a: "Children can join the Toddlers programme from 1.5 years. Pre-Primary (Montessori 1, 2 and 3) is for ages 3 to 5+.",
      },
      {
        q: "What are the preschool timings?",
        a: "Toddlers: 9:00 AM to 12:30 PM. Pre-Primary M1 and M2: 9:00 AM to 12:30 PM or 11:30 AM to 3:00 PM. M3: 9:00 AM to 3:00 PM.",
      },
      FAQ_TRANSPORT,
      FAQ_FEES,
    ],
    related: [
      { label: "Admissions", path: "/admissions" },
      { label: "Daycare in Manikonda", path: "/daycare-in-manikonda" },
      { label: "Montessori school in Manikonda", path: "/montessori-school-in-manikonda" },
    ],
  },
  {
    path: "/daycare-in-manikonda",
    title: "Daycare in Manikonda, Hyderabad (9 AM–5:30 PM) – Aspen Montessori House",
    description:
      "Full-day daycare in Manikonda for children aged 1.5 to 6, 9:00 AM to 5:30 PM, with Montessori activities, meals and rest time. Near Lanco Hills.",
    eyebrow: "Daycare in Manikonda",
    h1: "Full-day daycare in Manikonda for children aged 1.5 to 6",
    intro:
      "Aspen's daycare in Manikonda runs from 9:00 AM to 5:30 PM, so working parents can drop off in the morning and pick up after work. Children spend the day in the same warm, Montessori setting as our preschool, with learning, play, meals and rest built into a steady routine.",
    sections: [
      {
        heading: "What a day looks like",
        bullets: [
          "Structured Montessori sessions in the morning",
          "Nutritious meals and snacks",
          "Rest and quiet time",
          "Art, music and storytelling",
          "Indoor and outdoor play",
        ],
      },
      {
        heading: "For working parents near Lanco Hills",
        paragraphs: [
          "With a 1:7 adult-to-child ratio, an all-women team and our own transport since 2017, Aspen's daycare is a dependable choice for families in Manikonda, Chitrapuri Colony and Lanco Hills.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the daycare timings?",
        a: "Daycare runs from 9:00 AM to 5:30 PM, Monday to Friday.",
      },
      {
        q: "What age is the daycare for?",
        a: "Daycare is for children aged 1.5 to 6 years.",
      },
      {
        q: "Are meals included in daycare?",
        a: "Daycare includes nutritious meals and snacks along with rest time.",
      },
      FAQ_FEES,
      FAQ_LOCATION,
    ],
    related: [
      { label: "Admissions", path: "/admissions" },
      { label: "Preschool in Manikonda", path: "/preschool-in-manikonda" },
      { label: "Montessori school in Manikonda", path: "/montessori-school-in-manikonda" },
    ],
  },
  {
    path: "/montessori-school-in-manikonda",
    title: "Montessori School in Manikonda, Hyderabad – Aspen Montessori House",
    description:
      "Aspen Montessori House: an authentic Montessori school in Manikonda since 2016. Mixed-age classrooms, five Montessori areas, 1:7 ratio, all-women team.",
    eyebrow: "Montessori school in Manikonda",
    h1: "An authentic Montessori school in Manikonda since 2016",
    intro:
      "Aspen Montessori House was founded in 2016 by Jyothi Mohite and Vani Dhanashri as a small Montessori school in Manikonda, Hyderabad. Ten years and ten graduating batches later, we still follow Dr. Maria Montessori's approach: children choose purposeful work, learn with their hands and grow at their own pace.",
    sections: [
      {
        heading: "What makes our classrooms Montessori",
        bullets: [
          "Mixed-age, carefully prepared classrooms",
          "Self-paced, hands-on work with Montessori materials",
          "Five Montessori areas: Exercises of Practical Life, Sensorial, Arithmetic, Language and Cultural studies",
          "Teachers who observe and guide rather than lecture",
          "A 1:7 adult-to-child ratio",
        ],
      },
      {
        heading: "Ten years in Manikonda",
        paragraphs: [
          "2016: Aspen opens with Pre-Primary and Daycare. 2017: our own transport fleet. 2019–2020: a digital curriculum kept classes going online during COVID. 2025: more than 200 families served. 2026: our tenth batch graduates.",
        ],
      },
      { heading: "Programmes", bullets: PROGRAMS_BULLETS },
    ],
    faqs: [
      {
        q: "Who founded Aspen Montessori House?",
        a: "Aspen Montessori House was co-founded in 2016 by Jyothi Mohite and Vani Dhanashri, who still lead the school.",
      },
      {
        q: "Is Aspen a true Montessori school?",
        a: "Yes. Classrooms are mixed-age and prepared with Montessori materials across the five Montessori areas, and children work at their own pace with a 1:7 adult-to-child ratio.",
      },
      {
        q: "Which programmes does Aspen offer?",
        a: "Toddlers (1.5 to 2.5 years), Pre-Primary or Montessori 1, 2 and 3 (3 to 5+ years), and Daycare (1.5 to 6 years).",
      },
      FAQ_LOCATION,
      FAQ_FEES,
    ],
    related: [
      { label: "Admissions", path: "/admissions" },
      { label: "Preschool in Manikonda", path: "/preschool-in-manikonda" },
      { label: "Daycare in Manikonda", path: "/daycare-in-manikonda" },
    ],
  },
];

export function getLocalPage(path: string): LocalPage | undefined {
  return localPages.find((p) => p.path === path);
}
