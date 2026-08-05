import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Shield,
  Clock,
  Smartphone,
  Users,
  Award,
  CheckCircle,
  MapPin,
  Mail,
  MessageCircle,
  Phone,
  ArrowUpRight,
  ChevronRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  CalendarCheck,
  BarChart3,
  Briefcase,
  Leaf,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  EMAIL,
  WHATSAPP_NUMBER,
  PHONE_NUMBER,
  PHONE_NUMBER_RAW,
  GOOGLE_MAPS_URL,
  ADDRESS_FULL,
} from "@/lib/constants";

import summer1 from "@/assets/summer_1.webp";
import summer5 from "@/assets/summer_5.webp";
import teacherChild from "@/assets/teacher-child-carousel-1.webp";
import teacherChild2 from "@/assets/teacher-child-carousel-2.webp";
import corporateHero from "@/assets/corporate-hero.webp";

import { fadeUp } from "@/lib/animations";

// ── Fee plan data (from admin dashboard screenshot) ──────────────────────────
const feePlans = [
  { program: "Daycare 2hrs",  type: "daycare", tuition: 2850,  resource: 0,    admission: 0,     frequency: "Monthly"   },
  { program: "Daycare 4hrs",  type: "daycare", tuition: 5000,  resource: 0,    admission: 0,     frequency: "Monthly"   },
  { program: "Daycare 5hrs",  type: "daycare", tuition: 5500,  resource: 0,    admission: 0,     frequency: "Monthly"   },
  { program: "Toddlers",      type: "toddler", tuition: 8000,  resource: 0,    admission: 200,   frequency: "Monthly"   },
  { program: "Montessori-1",  type: "mont",    tuition: 82500, resource: 5000, admission: 10200, frequency: "Quarterly" },
  { program: "Montessori-1",  type: "mont",    tuition: 82500, resource: 5000, admission: 10200, frequency: "Yearly"    },
  { program: "Montessori-2",  type: "mont",    tuition: 88400, resource: 7000, admission: 10200, frequency: "Quarterly" },
  { program: "Montessori-2",  type: "mont",    tuition: 88400, resource: 7000, admission: 10200, frequency: "Yearly"    },
  { program: "Montessori-3",  type: "mont",    tuition: 95700, resource: 7000, admission: 5200,  frequency: "Quarterly" },
  { program: "Montessori-3",  type: "mont",    tuition: 95700, resource: 7000, admission: 5200,  frequency: "Yearly"    },
];

const trustSignals = [
  { icon: GraduationCap, title: "Trained Montessori Educators",   desc: "International AMI / Montessori pedagogy with low child-to-teacher ratios for individual attention." },
  { icon: Shield,         title: "Safe, Secured Campus",           desc: "24/7 CCTV, secured entry-exit, hygienic meal routines, and a nurse-on-call policy." },
  { icon: Clock,          title: "Flexible Daycare Hours",         desc: "2-hr, 4-hr, and 5-hr daycare slots. Full-day coverage from 9 AM to 5:30 PM for working parents." },
  { icon: Smartphone,     title: "Digital Parent Portal",          desc: "Real-time fee payments, monthly newsletters, attendance records, and reports — all online." },
  { icon: Users,          title: "Mixed-Age Learning",             desc: "Toddlers through Montessori-3 on a single campus. Siblings of all ages (1.5–6 yrs) welcome." },
  { icon: Award,          title: "Trusted by Hundreds of Families", desc: "Years of exceptional outcomes and glowing parent testimonials from across Hyderabad." },
];

const valueAdds = [
  { icon: Award,          title: "Priority Admission",          desc: "Corporate-partnered employees get priority enrolment slots — no waiting in the general queue." },
  { icon: HeartHandshake, title: "Dedicated Corporate Liaison",  desc: "One HR-friendly point of contact for onboarding, queries, and ongoing coordination." },
  { icon: CalendarCheck,  title: "Flexible Enrolment Windows",  desc: "New hire joining mid-year? We accommodate corporate timelines with flexible admission dates." },
  { icon: Briefcase,      title: "Custom Group Pricing",         desc: "Enrolling multiple employees' children? Contact us for pricing tailored to headcount and duration commitment." },
  { icon: BarChart3,      title: "Monthly HR Reports",           desc: "Digital attendance summaries and child progress updates shareable with your HR/benefits team." },
  { icon: Leaf,           title: "Employee Wellness Benefit",    desc: "Childcare support reduces absenteeism and measurably improves employee retention and morale." },
];

const photos = [
  { src: summer1,       alt: "Children engaged in summer activity" },
  { src: teacherChild,  alt: "Teacher guiding a child in hands-on learning" },
  { src: summer5,       alt: "Outdoor play and exploration session" },
  { src: teacherChild2, alt: "Teacher and child in Montessori classroom" },
];

const exploreLinks = [
  { to: "/about",      icon: Users,         title: "About Aspen",        desc: "Our story, founders, values, and what drives us every day." },
  { to: "/newsletter", icon: BookOpen,      title: "Monthly Newsletter",  desc: "See what our children experience and learn each month." },
  { to: "/programs",   icon: GraduationCap, title: "Our Programmes",     desc: "Detailed curriculum and age-wise programme breakdown." },
];

const fmtINR = (n: number) =>
  n === 0 ? "—" : `₹${n.toLocaleString("en-IN")}`;

const WA_CORP  = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aspen Montessori, I am enquiring about corporate partnership / employee childcare enrolment. Please share more details.")}`;
const WA_VISIT = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aspen Montessori, I'd like to book a campus visit for a corporate partnership enquiry. Please let me know available slots.")}`;

type FilterType = "all" | "daycare" | "toddler" | "mont";

export default function Corporate() {
  usePageMeta(
    "Corporate Childcare Partnership – Aspen Montessori House Hyderabad",
    "Partner with Aspen Montessori House for your employees' childcare needs. Flexible daycare and Montessori programmes for working families in Manikonda, Hyderabad.",
    { noindex: true }
  );

  const [filter, setFilter] = useState<FilterType>("all");
  const filtered = feePlans.filter((p) => filter === "all" || p.type === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden text-white py-24 md:py-36">
        {/* Background photo — blended subtly behind the gradient */}
        <img
          src={corporateHero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.35] scale-105"
        />
        {/* Gradient overlay — sits on top of the photo, blends it into brand colours */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-primary/65 to-amber-700/75" />
        {/* Decorative glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-black/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-semibold uppercase tracking-widest mb-6">
              <Building2 size={14} /> Corporate Partnership
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              The Best Start for Your<br className="hidden sm:block" />
              <span className="text-amber-300"> Employees' Children</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-3xl mx-auto mb-10 leading-relaxed">
              Partner with Aspen Montessori House — Hyderabad's most trusted Montessori and daycare — to give your
              team the gift of peace of mind. Because when parents aren't worried about childcare, great work happens.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href={WA_VISIT} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-emerald-900 font-bold rounded-full hover:bg-amber-50 transition-all shadow-lg text-sm">
                <MapPin size={16} /> Book a Campus Visit
              </a>
              <a href={WA_CORP} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 border border-white/30 text-white font-semibold rounded-full hover:bg-white/25 transition-all text-sm backdrop-blur-sm">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/70 text-xs font-medium">
              {["Manikonda, Hyderabad", "Ages 1.5 – 6 Years", "Montessori-Certified", "Daycare Available"].map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <CheckCircle size={12} className="text-amber-300" /> {b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PHOTO STRIP ── */}
      <section className="py-10 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {photos.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={p.src} alt={p.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── WHY ASPEN ── */}
        <section className="py-20">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Why Aspen?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">A Childcare Partner You Can Truly Rely On</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're not just a school. We're a thoughtfully built environment where every child thrives — and every working parent breathes easy.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trustSignals.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-md transition-all">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <s.icon size={22} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── PROGRAMMES ── */}
        <section className="py-16 border-t border-border">
          <motion.div {...fadeUp} className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Our Programmes</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Designed for Working Families</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From half-day Toddler groups to full-day Montessori and extended Daycare — we have a programme for every schedule.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5 mb-6">
            {[
              { title: "Daycare",             age: "1.5–6 yrs",   timing: "9 AM – 5:30 PM",       desc: "Full working-day coverage with Montessori activities, meals, rest time, and outdoor play.", color: "border-amber-500/30 bg-amber-500/5" },
              { title: "Toddlers",            age: "1.5–2.5 yrs", timing: "9 AM – 12:30 PM",      desc: "Gentle first-steps programme with sensory play, music, and guided social exploration.", color: "border-violet-500/30 bg-violet-500/5" },
              { title: "Pre-Primary (M1–M3)", age: "3–5+ yrs",    timing: "9 AM – 12:30 PM / 3 PM", desc: "Full Montessori curriculum: practical life, language, maths, science, and cultural studies.", color: "border-primary/30 bg-primary/5" },
            ].map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`rounded-2xl border p-6 ${p.color}`}>
                <h3 className="font-bold text-foreground text-lg mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground font-medium mb-0.5">Ages: {p.age}</p>
                <p className="text-xs text-muted-foreground font-medium mb-3">Timings: {p.timing}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <Link to="/programs" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Learn More <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── FEE TABLE ── */}
        <section className="py-16 border-t border-border">
          <motion.div {...fadeUp} className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Transparent Pricing</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Programme Fee Plans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              All fees are per child, per billing period. For group enrolments, contact us for custom pricing.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {(["all", "daycare", "toddler", "mont"] as FilterType[]).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                  filter === f
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background border-border text-muted-foreground hover:border-primary/50"
                }`}>
                {{ all: "All Plans", daycare: "Daycare", toddler: "Toddlers", mont: "Montessori" }[f]}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/60 border-b border-border">
                  <th className="text-left py-3.5 px-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Programme</th>
                  <th className="text-left py-3.5 px-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Frequency</th>
                  <th className="text-right py-3.5 px-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Tuition Fee</th>
                  <th className="text-right py-3.5 px-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Resource Fee</th>
                  <th className="text-right py-3.5 px-5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Admission Fee</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={`${p.program}-${p.frequency}-${i}`}
                    className="border-b border-border/60 last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-foreground">{p.program}</td>
                    <td className="py-3.5 px-5">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        p.frequency === "Monthly"   ? "bg-blue-500/10 text-blue-700 dark:text-blue-400"
                        : p.frequency === "Quarterly" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                        : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}>{p.frequency}</span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-foreground font-medium">{fmtINR(p.tuition)}</td>
                    <td className="py-3.5 px-5 text-right font-mono text-muted-foreground">{fmtINR(p.resource)}</td>
                    <td className="py-3.5 px-5 text-right font-mono text-muted-foreground">{fmtINR(p.admission)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex items-start gap-3 px-5 py-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
            <span className="shrink-0 text-amber-600 dark:text-amber-400 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </span>
            <p className="text-sm text-amber-900 dark:text-amber-300 leading-relaxed">
              <span className="font-semibold">Note: </span>
              Fees are indicative per child per period and subject to revision.{" "}
              <span className="font-semibold">Contact us for custom corporate group pricing</span>{" "}
              based on headcount and duration commitment.
            </p>
          </div>
        </section>

        {/* ── VALUE-ADDS ── */}
        <section className="py-16 border-t border-border">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">What You Get</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Built for Corporate Partners</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              More than a school — a structured childcare partnership that works around your business.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {valueAdds.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="flex gap-4 p-6 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-sm transition-all">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mt-0.5">
                  <v.icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── EXPLORE MORE ── */}
        <section className="py-16 border-t border-border">
          <motion.div {...fadeUp} className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Learn More</p>
            <h2 className="text-3xl font-bold text-foreground mb-4">Explore What Makes Aspen Special</h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5">
            {exploreLinks.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link to={l.to}
                  className="flex flex-col h-full p-6 bg-card border border-border rounded-2xl hover:border-primary/40 hover:shadow-md transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <l.icon size={20} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{l.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{l.desc}</p>
                  <div className="flex items-center gap-1 text-primary text-sm font-semibold mt-4">
                    Explore <ArrowUpRight size={14} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      {/* ── CAMPUS VISIT ── */}
      <section className="bg-muted/40 border-y border-border py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Visit Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Experience Aspen First-Hand</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Words only go so far. Come walk through our campus, meet our teachers, and see why hundreds of families trust us.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={summer1} alt="Aspen Montessori campus environment" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="shrink-0 text-primary mt-0.5" size={18} />
                  <div>
                    <p className="font-semibold text-foreground text-sm">Our Address</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{ADDRESS_FULL}</p>
                  </div>
                </div>
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                  Open in Google Maps <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-foreground">How to Book a Campus Visit</h3>
              <ol className="space-y-5">
                {[
                  "WhatsApp or call us with your preferred date and time.",
                  "We confirm a 30–45 minute guided campus tour slot.",
                  "Visit, meet our educators, and see your child's future classroom.",
                ].map((text, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">{i + 1}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-1">{text}</p>
                  </li>
                ))}
              </ol>
              <div className="flex flex-col gap-3 pt-2">
                <a href={WA_VISIT} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:opacity-90 transition-all text-sm">
                  <MessageCircle size={16} /> Book via WhatsApp
                </a>
                <a href={`tel:${PHONE_NUMBER_RAW}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-muted border border-border text-foreground font-semibold rounded-xl hover:bg-muted/70 transition-all text-sm">
                  <Phone size={16} /> Call {PHONE_NUMBER}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT BAR ── */}
      <section className="bg-gradient-to-r from-emerald-900 via-primary to-amber-700 py-16 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Partner with Aspen?</h2>
            <p className="text-white/80 mb-10 max-w-xl mx-auto">
              Reach out via any channel. Our team typically responds within a few hours during school hours.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href={`mailto:${EMAIL}?subject=Corporate%20Childcare%20Partnership%20Enquiry`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-900 font-bold rounded-full hover:bg-amber-50 transition-all text-sm shadow-lg">
                <Mail size={16} /> Email Us
              </a>
              <a href={WA_CORP} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 border border-white/30 text-white font-semibold rounded-full hover:bg-white/25 transition-all text-sm backdrop-blur-sm">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a href={`tel:${PHONE_NUMBER_RAW}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 border border-white/30 text-white font-semibold rounded-full hover:bg-white/25 transition-all text-sm backdrop-blur-sm">
                <Phone size={16} /> {PHONE_NUMBER}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
