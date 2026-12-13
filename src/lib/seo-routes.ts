/**
 * SEO metadata for each public route.
 * Used by the Vite build plugin to generate per-route HTML files
 * with unique meta tags.
 */
import { localPages, type LocalPage } from "./local-pages";

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  /** Raw HTML injected into #root so crawlers see real content before JS loads */
  criticalHtml?: string;
  /** Extra JSON-LD blocks for this page's <head> */
  jsonLd?: string[];
  /** Keep out of search results (finished events etc.) */
  noindex?: boolean;
}

const SITE = "https://aspenmontessori.in";

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Faq = { q: string; a: string };

function faqJsonLd(faqs: Faq[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

/** Same text the React page shows (LocalLandingPage.tsx), as static HTML. */
function localPageHtml(p: LocalPage): string {
  const sections = p.sections
    .map((s) => {
      const paras = (s.paragraphs ?? []).map((t) => `<p>${esc(t)}</p>`).join("");
      const list = s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
      return `<h2>${esc(s.heading)}</h2>${paras}${list}`;
    })
    .join("\n      ");
  const faqs = p.faqs.map((f) => `<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`).join("");
  const related = p.related.map((r) => `<a href="${r.path}">${esc(r.label)}</a>`).join(" · ");
  return `<p>${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p>${esc(p.intro)}</p>
      <p><a href="https://wa.me/917032000862">WhatsApp +91 70320 00862</a> · <a href="tel:+917032000862">Call +91 70320 00862</a></p>
      ${sections}
      <h2>Questions parents ask</h2><dl>${faqs}</dl>
      <h2>Visit Aspen Montessori House</h2>
      <p>Lanco Hills Private Rd, Sai Vaibhav Layout, Chitrapuri Colony, Manikonda, Hyderabad, Telangana 500089. <a href="https://maps.app.goo.gl/AgRLa3BbKTZxHKe58">Get directions</a></p>
      <nav><a href="/">Home</a> · ${related} · <a href="/programs">All programmes</a></nav>`;
}


export const seoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "Aspen Montessori House – Preschool &amp; Daycare in Manikonda",
    description:
      "Montessori preschool and daycare in Manikonda, Hyderabad, since 2016. Toddlers, Pre-Primary &amp; Daycare for ages 1.5–6. Admissions open for 2027–28.",
    // Only text the rendered homepage shows (Google treats bot-only text as cloaking).
    criticalHtml: `<h1>Where Learning Begins With Joy</h1>
      <p>Aspen Montessori House: a nurturing Montessori environment where children discover, explore, and grow at their own pace.</p>
      <p>"Free the child's potential, and you will transform him into the world." — Dr. Maria Montessori</p>
      <h2>Learning Through Discovery Every Day</h2>
      <p>At Aspen Montessori, we combine nurturing care and education to help children learn naturally and confidently. Our teachers cultivate curiosity, kindness, and creativity in every student.</p>
      <ul><li>Safe nurturing environment</li><li>Certified Montessori teachers</li><li>Small group learning</li><li>1:7 adult-to-children ratio</li></ul>
      <h2>Explore Our Programs</h2>
      <ul>
        <li><strong>Toddlers</strong> – 1.5 – 2.5 years. Sensory exploration and early independence in a safe, nurturing environment.</li>
        <li><strong>Pre-Primary</strong> – 3 – 5+ years. Building foundations through hands-on Montessori materials — from early exploration to school readiness.</li>
        <li><strong>Daycare</strong> – 1.5 – 6 years. Extended care with learning activities in a safe, joyful space.</li>
      </ul>
      <h2>Admissions: Begin Your Child's Journey Today</h2>
      <ol><li>Schedule a Visit</li><li>Submit Application</li><li>Meet &amp; Interact</li><li>Welcome to Aspen</li></ol>
      <h2>Get In Touch</h2>
      <p>Lanco Hills Private Rd, Sai Vaibhav Layout, Sai Aishwarya Layout, Chitrapuri Colony, Manikonda, Hyderabad, Telangana 500089. <a href="tel:+917032000862">+91-7032000862</a> · aspenmontessorihouse@gmail.com</p>
      <nav>
        <a href="/about">About Us</a> <a href="/programs">Programs</a> <a href="/gallery">Gallery</a> <a href="/newsletter">Newsletter</a> <a href="/contact">Contact Us</a>
        <a href="/admissions">Admissions</a> <a href="/preschool-in-manikonda">Preschool in Manikonda</a> <a href="/daycare-in-manikonda">Daycare in Manikonda</a> <a href="/montessori-school-in-manikonda">Montessori School in Manikonda</a>
      </nav>`,
  },
  {
    path: "/about",
    title: "About Us – Aspen Montessori House, Manikonda",
    description:
      "Learn about Aspen Montessori House — proudly led by an all-women team. Our mission, values, and journey as a leading Montessori preschool in Hyderabad.",
    criticalHtml: `<h1>About Aspen Montessori House</h1>
      <p>Founded in 2016, Aspen Montessori House is a leading early-childhood education centre in Hyderabad, proudly led by an all-women team, following the Montessori philosophy of hands-on, child-led learning in a carefully prepared mixed-age group environment.</p>
      <h2>Our Mission</h2>
      <p>To provide a joyful, inclusive Montessori environment where every child is empowered to learn at their own pace and build the skills they need to flourish in life.</p>
      <h2>Our Vision</h2>
      <p>To provide an enriching Montessori environment that encourages self-directed learning, critical thinking, and holistic development — nurturing confident, compassionate children who are prepared for the world ahead.</p>
      <h2>Why Montessori?</h2>
      <ul><li>Exercises of Practical Life</li><li>Sensorial</li><li>Arithmetic</li><li>Language</li><li>Cultural</li></ul>
      <h2>Our Values</h2>
      <ul><li>Nurturing Care</li><li>Observation-Led</li><li>Curiosity First</li><li>Safe Environment</li><li>Excellence</li><li>Community</li></ul>
      <h2>Milestones</h2>
      <p>2016: Inception of Aspen Montessori — launched Pre-Primary and Daycare programmes · 2017: Dedicated transport fleet · 2018: Khel Aspen sports event · 2019–2020: Digital curriculum for COVID online classes · 2025: 200+ families served · 2026: Proudly celebrated the graduation of 10 batches of confident, curious learners.</p>
      <h2>Achievements &amp; Recognition</h2>
      <p>Recognised for excellence in Montessori education, innovative curriculum design, and meaningful community impact.</p>
      <h2>Our Teaching &amp; Staff</h2>
      <p>An all-women teaching staff with long tenure, regular professional development, and a 1:7 adult-to-children ratio ensuring personalised attention.</p>
      <nav><a href="/">Home</a> · <a href="/programs">Programs</a> · <a href="/gallery">Gallery</a></nav>`,
  },
  {
    path: "/programs",
    title: "Programs – Aspen Montessori House, Manikonda",
    description:
      "Toddlers, Pre-Primary (Montessori 1–3) and Daycare programs for children aged 1.5 to 6 at Aspen Montessori House, Manikonda, Hyderabad.",
    criticalHtml: `<h1>Our Programs</h1>
      <p>Each program follows authentic Montessori pedagogy tailored to your child's developmental stage.</p>
      <h2>Toddlers (1.5–2.5 years) — 9:00 AM – 12:30 PM</h2><p>Sensory exploration and early independence in a safe, nurturing environment.</p>
      <h2>Pre-Primary (3–5+ years)</h2><p>M1 &amp; M2 Shift 1: 9:00 AM – 12:30 PM, Shift 2: 11:30 AM – 3:00 PM | M3: 9:00 AM – 3:00 PM. Building foundations through hands-on Montessori materials — from early exploration to school readiness in a carefully prepared mixed-age environment.</p>
      <h2>Daycare (1.5–6 years) — 9:00 AM – 5:30 PM</h2><p>Extended care blending Montessori activities with rest and play.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/gallery">Gallery</a></nav>`,
  },
  {
    path: "/gallery",
    title: "Gallery – Aspen Montessori House, Manikonda",
    description:
      "See photos of life at Aspen Montessori — classrooms, outdoor play, art activities, and happy children learning through Montessori methods.",
    criticalHtml: `<h1>Gallery</h1>
      <p>Photos of life at Aspen Montessori — classrooms, outdoor play, art activities, and happy children learning through Montessori methods in Hyderabad.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/programs">Programs</a></nav>`,
  },
  {
    path: "/newsletter",
    title: "Newsletter – Aspen Montessori House, Manikonda",
    description: "News, events and classroom stories from Aspen Montessori House, a Montessori preschool and daycare in Manikonda, Hyderabad.",
    criticalHtml: `<h1>Newsletter</h1>
      <p>Stay updated with the latest news, events, and stories from Aspen Montessori Hyderabad. Read about student achievements, upcoming events, and Montessori insights.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/programs">Programs</a></nav>`,
  },
  {
    path: "/summer-camp",
    noindex: true,
    title: "Summer Camp 2026 – Aspen Montessori House",
    description:
      "Aspen Montessori Summer Camp from April 13 to May 8, 2026. Arts, science, music, dance and more fun activities for children in Hyderabad.",
    criticalHtml: `<h1>Summer Camp 2026</h1>
      <p>Aspen Montessori Summer Camp runs from April 13 to May 8, 2026. Activities include arts &amp; crafts, science experiments, music, dance, and outdoor adventures for children in Hyderabad.</p>
      <p>Summer Camp 2026 has ended. Follow <a href="https://www.instagram.com/aspen_montessori_house/">@aspen_montessori_house</a> for the 2027 dates.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/programs">Programs</a></nav>`,
  },
  {
    path: "/privacy",
    title: "Privacy Policy – Aspen Montessori House",
    description:
      "Privacy Policy for Aspen Montessori House. Learn how we collect, use, and protect your personal information.",
    criticalHtml: `<h1>Privacy Policy</h1>
      <p>Learn how Aspen Montessori House collects, uses, and protects your personal information in accordance with India's Digital Personal Data Protection Act, 2023.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/terms">Terms &amp; Conditions</a></nav>`,
  },
  {
    path: "/terms",
    title: "Terms & Conditions – Aspen Montessori House",
    description:
      "Terms and Conditions for using the Aspen Montessori website. Read about website usage, disclaimers, and policies.",
    criticalHtml: `<h1>Terms &amp; Conditions</h1>
      <p>Terms and Conditions for using the Aspen Montessori House website. Read about website usage, intellectual property, disclaimers, and governing law.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/privacy">Privacy Policy</a></nav>`,
  },
  {
    path: "/refund",
    title: "Cancellation & Refund Policy – Aspen Montessori House",
    description:
      "Cancellation and Refund Policy for Aspen Montessori House. Read about fee refunds, double payments, and school withdrawal terms.",
    criticalHtml: `<h1>Cancellation &amp; Refund Policy</h1>
      <p>Cancellation and Refund Policy for Aspen Montessori House. Explains how double payments and mid-term admissions withdrawals are processed.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/contact">Contact Us</a></nav>`,
  },
  {
    path: "/shipping",
    title: "Shipping & Delivery Policy – Aspen Montessori House",
    description:
      "Shipping and Delivery Policy for Aspen Montessori House. Explains distribution of materials and education service delivery.",
    criticalHtml: `<h1>Shipping &amp; Delivery Policy</h1>
      <p>Explains campus distribution of learning materials and daycare/school service delivery details for Aspen Montessori House.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/contact">Contact Us</a></nav>`,
  },
  {
    path: "/contact",
    title: "Contact Us – Aspen Montessori House, Manikonda",
    description:
      "Contact Aspen Montessori House, Manikonda, Hyderabad: phone +91 70320 00862, email, campus address, directions and working hours.",
    criticalHtml: `<h1>Contact Us</h1>
      <p>Get in touch with Aspen Montessori House for admissions and general enquiries in Manikonda, Hyderabad.</p>
      <nav><a href="/">Home</a> · <a href="/about">About Us</a> · <a href="/programs">Our Programs</a></nav>`,
  },
  ...localPages.map(
    (p): SeoRoute => ({
      path: p.path,
      title: esc(p.title),
      description: esc(p.description),
      criticalHtml: localPageHtml(p),
      // Breadcrumbs are added in the browser by usePageMeta
      jsonLd: [faqJsonLd(p.faqs)],
    }),
  ),
];
