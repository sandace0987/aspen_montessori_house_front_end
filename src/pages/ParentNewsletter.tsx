import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, BookOpen, TreePine, Users, Star, Loader2, Droplets, Palette, Music } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useAuth } from "@/context/AuthContext";

const currentNewsletter = {
  title: "Aspen Montessori House Newsletter",
  edition: "October 2026, Issue 05, Release 10",
  date: "October 2026",
  articles: [
    {
      icon: Star,
      title: "The month that was!!",
      content:
        "September was a vibrant and joyful month at Aspen! From the divine celebrations of Janmashtami and Ganapathi to enriching academic explorations, our children were immersed in learning and festivity. The Parent-Teacher Conference beautifully brought our Aspen family together, strengthening our community spirit. We wrapped up the month with interactive presentations, hands-on activities, and exciting new concepts that truly sparked curiosity and wonder in our little learners.",
    },
    {
      icon: Users,
      title: "Janmashtami Celebrations",
      content:
        "Our little Krishnas and Radhas lit up Aspen with devotion and joy as we celebrated Janmashtami with great enthusiasm. The classrooms were adorned with vibrant decorations, peacock feathers, and matkis.\n\nThe children came dressed as adorable Radha and Krishna, adding charm to the festive spirit. The day began with a delightful story on the birth of Lord Krishna, helping children understand the values of love, truth, and kindness. The highlight of the celebration was the cheerful Matki Phod activity. It was a day filled with devotion, music, and joyful giggles, creating beautiful memories of our cultural heritage.",
    },
    {
      icon: Star,
      title: "Ganesha Celebrations",
      content:
        "The spirit of devotion and joy filled Aspen as we celebrated Ganapathi Festival with great enthusiasm. The environment was beautifully decorated with flowers and a Ganesha idol. The day began with a short story about Lord Ganesha — the symbol of wisdom and remover of obstacles, helping children connect with our culture.\n\nOur little devotees offered flowers and chanted 'Ganapathi Bappa Morya' with folded hands. Children enjoyed hands-on activities like making Ganesha crafts, and the celebration became even more joyful as they beautifully danced to cheerful Ganesh songs, spreading smiles all around.",
    },
    {
      icon: Palette,
      title: "Brown Day",
      content:
        "Our little learners celebrated Brown Day with great excitement and confidence! Dressed in different shades of brown, the children looked adorable and were all set for the day. They brought a variety of brown-coloured objects from home and beautifully showcased them to their friends. From teddy bears and wooden toys to chocolates and leaves, every object had a story.\n\nThe highlight of the day was seeing our little ones speak confidently about their things in front of the class. This fun-filled activity not only helped them recognize the colour brown but also enhanced their vocabulary, public speaking, and self-confidence in a joyful way.",
    },
    {
      icon: BookOpen,
      title: "Working Environment — Exercises of Practical Life: Spooning",
      content:
        "Practical life activities form the foundation of independence in the Montessori classroom. The core benefits of the Montessori spooning activity include:\n\n• Concentration and Focus: Even a brief, repetitive two-to-three-minute session of careful balancing requires intense mental focus, expanding the child's overall attention span.\n• Independence and Confidence: Mastering the tool empowers children to successfully feed themselves, serve their own snacks, and clean up after themselves, building authentic self-esteem.\n• Patience & 'Control of Error': If materials spill, the sound or sight acts as a built-in correction mechanism. The child learns to slowly self-correct and manage mistakes without adult intervention.",
    },
    {
      icon: Users,
      title: "Toddlers Group",
      content:
        "Toddlers are engaged in vocabulary enhancement activities to broaden their language skills. They are also exploring shapes through crafts, specifically focusing on the triangle. These hands-on craft activities help them understand the concept of triangles while supporting their language development.",
    },
    {
      icon: TreePine,
      title: "Mont1 Activities",
      content:
        "Children are working with dimensional materials, such as the Red rods, Brown stairs, and Color tablets which help them sensorially understand physical properties like long and short, thick and thin, and color respectively. They have been introduced to the Geometry cabinet, providing hands-on experiences to explore and internalize these properties.\n\nIn English, they have been introduced to sandpaper letters like 'a', 'c', and 'm'. They are also working with flashcards to learn the concept of the first sound of any word, which helps develop their phonemic awareness and language skills.",
    },
    {
      icon: BookOpen,
      title: "Mont2 Activities",
      content:
        "Children are working with the Moveable Alphabet to make 3-letter words and 4 to 5-letter words. In the area of arithmetic, children are working with Seguin Boards I and II and Static bead and card material.\n\nThese materials help them associate quantities with numbers from 11 to 99 and aids to understand the Decimal System. Through hands-on activities with the Seguin Boards and Static material, children are building a concrete understanding of number values and quantities, which reinforces their grasp of numerical concepts and their relationship to written numbers.",
    },
    {
      icon: Star,
      title: "Mont3 Activities",
      content:
        "• Language: Children are exploring vowels, consonants, and phonograms such as 'tion/sion' to strengthen their phonetic skills and understand word structures. They have also been introduced to concepts of singular and plural, identification of articles, along with vocabulary-building activities in Hindi.\n• Arithmetic: They are working with the Subtraction Strip Board to build clarity in subtraction.\n• Science: Children explored the process of germination and photosynthesis with the growing of palak leaves. They are also exploring the cardinal directions: East, West, North, and South.",
    },
  ],
  monthlyThemes: {
    theme: "Animals",
    color: "Brown",
    song: "See you later alligator!",
    story: "Facts on Tiger",
  },
  upcomingEvents: [
    {
      date: "Oct 02",
      event: "Holiday on account of Gandhi Jayanthi",
    },
    {
      date: "Oct 09",
      event: "Dussehra celebration — Children are expected to come in festive attire and bring 50 grams of flowers to decorate Bathukamma.",
    },
    {
      date: "Oct 12 – 22",
      event: "Dussehra holidays (Term I vacation)",
    },
    {
      date: "Oct 23",
      event: "School reopens after Term I vacation",
    },
    {
      date: "Oct 30 (Fri)",
      event: "Show and Tell activity (Animals theme): Mont1 brings any Terrestrial animal, Mont2 brings any Aquatic animal, Mont3 brings any Aerial animal and speaks a few lines.",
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
