import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, BookOpen, TreePine, Users, Star, Loader2, Droplets, Palette, Music } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useAuth } from "@/context/AuthContext";

const currentNewsletter = {
  title: "Aspen Montessori House Newsletter",
  edition: "August 2026, Issue 03, Release 10",
  date: "August 2026",
  articles: [
    {
      icon: Star,
      title: "The month that was!!",
      content:
        "July was a wonderful month of transition and growth at Aspen Montessori House. As the children settled into their prepared environment, they became more confident in following classroom routines and choosing purposeful work independently.\n\nIt has been a joy to see new friendships blossom as the children practice grace and courtesy, collaborate with their peers, and develop a strong sense of belonging within our Montessori community. The trusting relationships between the children and their teachers continue to grow, creating a nurturing environment where every child feels safe, respected, and inspired to learn. We are delighted to see our children becoming more independent, confident, and engaged as they continue their Montessori journey.",
    },
    {
      icon: Users,
      title: "Blue Day Celebration",
      content:
        "Our Blue Day celebration brought lots of excitement and joy! Dressed in shades of blue, the children confidently shared their favorite blue objects, strengthening their communication skills and self-confidence. The celebration concluded with an umbrella craft, encouraging creativity while making wonderful memories together.",
    },
    {
      icon: BookOpen,
      title: "Working Environment – Chapathi Making",
      content:
        "In a Montessori classroom, practical life activities help children develop independence, concentration, coordination, and confidence. Chapathi making is one such meaningful activity that connects children to everyday life while building essential skills.",
    },
    {
      icon: Users,
      title: "Toddler Group",
      content:
        "Our toddlers are joyfully building their language skills through engaging vocabulary activities – rhymes & songs and body parts. These playful experiences help children expand their vocabulary, improve listening skills, and develop clear speech in a natural and enjoyable way. Singing rhymes and action songs encourages children to recognize new words, follow simple instructions, and express themselves with growing confidence.",
    },
    {
      icon: TreePine,
      title: "Mont1 Activities",
      content:
        "Our Mont 1 children are becoming increasingly confident and independent as they engage in Practical Life activities. They are learning how to carefully roll and unroll a mat, carry and place a chowki (small table), and handle classroom materials with care and responsibility. These foundational exercises help develop coordination, concentration, order, and independence while fostering respect for their environment. In the Sensorial area, the children have begun exploring the Cylinder Blocks, Pink Tower. These dimensional materials isolate concepts such as size, height, width, length, and thickness, allowing children to refine their visual discrimination through hands-on exploration.",
    },
    {
      icon: BookOpen,
      title: "Mont2 Activities",
      content:
        "The children are developing their early language skills through activities with the Moveable Alphabet, creating and building three-letter words while strengthening their phonetic awareness. In Arithmetic, the children are exploring Static Cards and Bead Material along with Seguin Board 1. These materials provide concrete experiences that help children connect quantities with symbols, understand number relationships, and build a strong foundation in the Decimal System.",
    },
    {
      icon: Star,
      title: "Mont3 Activities",
      content:
        "Children are presented with long vowel sounds (a-e, o-e, i-e) and phonograms, such as oo and ee which enhance their phonetic skills and understanding of word structures. In Arithmetic, they are working with simple additions and sequential numbers. In Science they are working with Land, air and water concept.",
    },
  ],
  monthlyThemes: {
    theme: "Plants",
    color: "Green",
    song: "We shall over come",
    story: "The Enormous Turnip",
  },
  upcomingEvents: [
    {
      date: "Aug 07",
      event: "Bonalu Celebration (there is no extended session for Mont 3 children)",
    },
    {
      date: "Aug 08",
      event: "Orientation Program for New admission children",
    },
    {
      date: "Aug 10",
      event: "Holiday on account of Bonalu procession",
    },
    {
      date: "Aug 14",
      event: "Independence Day celebration",
    },
    {
      date: "Aug 21",
      event: "Holiday on account of Varalakshmi vratham",
    },
    {
      date: "Aug 26",
      event: "Holiday on account of Milad unnabi",
    },
    {
      date: "Aug 27",
      event: "Raksha bandhan celebration",
    },
    {
      date: "Aug 28",
      event: "Holiday on account of Raksha bandhan",
    },
    {
      date: "Aug 31",
      event: "Dr. Maria Montessori Birthday celebrations (Show & Tell activity). Parents are requested to send ONLY ONE flower along with their ward. Children wear Green Color. Mont1 children bring any Green color object; Mont2 & Mont3 children bring any natural green color object and speak a few lines about the same.",
    },
  ],
};

export default function ParentNewsletter() {
  const { isAuthenticated, isLoading, roles } = useAuth();
  usePageMeta("Parent Newsletter – Aspen Montessori", undefined, { noindex: true });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-primary" size={32} />
          <p className="text-sm text-muted-foreground animate-pulse">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || (!roles.includes("parent") && !roles.includes("admin"))) {
    return <Navigate to="/parent" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Back link */}
        <Link
          to="/parent"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-2">Parent Newsletter</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">{currentNewsletter.title}</h1>
          <div className="inline-flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar size={14} />
            {currentNewsletter.edition} &middot; Published {currentNewsletter.date}
          </div>
        </div>

        {/* Articles */}
        <div className="space-y-8 mb-12">
          {currentNewsletter.articles.map((article) => (
            <article key={article.title} className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <article.icon size={20} />
                </div>
                <div>
                  <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">{article.title}</h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{article.content}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Monthly Themes & Upcoming Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Monthly Themes */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 border-b border-border pb-3">
              <Droplets className="text-blue-500" size={20} />
              Themes of the Month
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="font-semibold text-muted-foreground w-36">Theme of the Month:</span>
                <span className="text-foreground font-medium">{currentNewsletter.monthlyThemes.theme}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-muted-foreground w-36">Color of the Month:</span>
                <span className="text-blue-600 font-bold">{currentNewsletter.monthlyThemes.color}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-muted-foreground w-36">Song of the Month:</span>
                <span className="text-foreground font-medium flex items-center gap-1.5">
                  <Music size={14} className="text-muted-foreground" />
                  {currentNewsletter.monthlyThemes.song}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-semibold text-muted-foreground w-36">Story of the Month:</span>
                <span className="text-foreground font-medium flex items-center gap-1.5">
                  <BookOpen size={14} className="text-muted-foreground" />
                  {currentNewsletter.monthlyThemes.story}
                </span>
              </li>
            </ul>
          </div>

          {/* Upcoming Events sidebar */}
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2 border-b border-border/20 pb-3">
              <Calendar className="text-primary" size={20} />
              Upcoming Events
            </h3>
            <ul className="space-y-4">
              {currentNewsletter.upcomingEvents.map((evt) => (
                <li key={evt.event} className="flex items-start gap-3">
                  <span className="shrink-0 text-xs font-bold text-primary bg-primary/10 rounded-lg px-2.5 py-1 w-20 text-center">
                    {evt.date}
                  </span>
                  <span className="text-sm text-foreground leading-relaxed">{evt.event}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
