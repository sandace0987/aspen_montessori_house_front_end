import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { fadeUp } from "@/lib/animations";
import { getLocalPage, SCHOOL_FACTS } from "@/lib/local-pages";
import NotFound from "./NotFound";
import PhotoStrip from "@/components/PhotoStrip";

/**
 * Admissions page and local landing pages (preschool / daycare / Montessori
 * school in Manikonda). Content lives in src/lib/local-pages.ts; the build
 * puts the same text into the page's HTML for crawlers.
 */
export default function LocalLandingPage() {
  const { pathname } = useLocation();
  const page = getLocalPage(pathname.replace(/\/+$/, "") || "/");

  usePageMeta(page?.title ?? "Aspen Montessori House", page?.description);

  if (!page) return <NotFound />;

  const whatsappText = encodeURIComponent(
    "Hi! I'd like to know about admissions at Aspen Montessori House.",
  );

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <motion.header {...fadeUp} className="mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-primary mb-2">{page.eyebrow}</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">{page.h1}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">{page.intro}</p>

          {/* Buttons size to their text and sit left on phones, so the
              floating chat button (bottom-right) never covers them */}
          <div className="flex flex-col items-start sm:flex-row sm:items-center gap-3 mt-8">
            <a
              href={`https://wa.me/${SCHOOL_FACTS.whatsapp}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium tracking-wide hover:shadow-lg transition-all"
            >
              <MessageCircle size={18} /> WhatsApp us
            </a>
            <a
              href={SCHOOL_FACTS.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-primary/30 text-primary font-medium tracking-wide hover:bg-primary/5 transition-all"
            >
              Book a school visit <ArrowUpRight size={18} />
            </a>
            <a
              href={`tel:${SCHOOL_FACTS.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 px-2 sm:px-7 py-3 rounded-full text-foreground/80 font-medium hover:text-primary transition-colors"
            >
              <Phone size={18} /> {SCHOOL_FACTS.phoneDisplay}
            </a>
          </div>
        </motion.header>

        {page.path === "/admissions" && (
          <div className="-mt-2 mb-14">
            <PhotoStrip label="Life at Aspen Montessori House" />
          </div>
        )}

        <div className="space-y-10 mb-14">
          {page.sections.map((s) => (
            <motion.section key={s.heading} {...fadeUp} className="bg-card border border-border rounded-3xl p-7 md:p-9">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="text-muted-foreground leading-relaxed mb-3 last:mb-0">{p}</p>
              ))}
              {s.bullets && (
                <ul className={`space-y-2.5 ${s.paragraphs ? "mt-4" : ""}`}>
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-foreground/85 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
        </div>

        <motion.section {...fadeUp} className="mb-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-semibold mb-6">Questions parents ask</h2>
          <dl className="divide-y divide-border border-y border-border">
            {page.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold mb-1.5">{f.q}</dt>
                <dd className="text-muted-foreground leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        <motion.section {...fadeUp} className="bg-primary rounded-3xl p-8 md:p-12 text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary-foreground mb-3">Visit Aspen Montessori House</h2>
          <p className="text-primary-foreground/85 max-w-xl mx-auto mb-6 flex items-start justify-center gap-2">
            <MapPin size={18} className="shrink-0 mt-1" /> {SCHOOL_FACTS.address}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={SCHOOL_FACTS.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-card text-foreground font-medium tracking-wide hover:shadow-lg transition-all"
            >
              Book a school visit <ArrowUpRight size={18} />
            </a>
            <a
              href={SCHOOL_FACTS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary-foreground/30 text-primary-foreground font-medium tracking-wide hover:bg-primary-foreground/10 transition-all"
            >
              Get directions
            </a>
          </div>
        </motion.section>

        <nav aria-label="Related pages" className="flex flex-wrap gap-3 justify-center">
          {page.related.map((r) => (
            <Link
              key={r.path}
              to={r.path}
              className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/40 transition-colors"
            >
              {r.label}
            </Link>
          ))}
          <Link
            to="/programs"
            className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/40 transition-colors"
          >
            All programmes
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
