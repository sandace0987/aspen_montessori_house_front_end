import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, X } from "lucide-react";

// Short, evergreen lines. Dated school events go here only while they are
// upcoming; remove them once they pass so the banner never looks stale.
const events = [
  "🎓 Admissions open for 2027–28: Toddlers, Pre-Primary & Daycare",
  "🌳 Celebrating 10 years of Aspen Montessori House (2016–2026)",
  "🏫 Book a school visit: Lanco Hills Private Rd, Manikonda",
];

const repeated = [...events, ...events];

export default function EventsBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div data-events-banner className="bg-accent text-accent-foreground overflow-hidden whitespace-nowrap relative" role="marquee" aria-label="School news">
      <Link to="/admissions" className="flex items-center h-12 animate-marquee pr-10" aria-label="Admissions open for 2027–28">
        {repeated.map((event, i) => (
          <span key={i} className="inline-flex items-center gap-1.5 text-base font-medium px-6">
            <CalendarDays size={14} className="shrink-0 opacity-70" />
            {event}
            <span className="opacity-30 ml-6">•</span>
          </span>
        ))}
      </Link>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-white/90 text-accent hover:bg-white transition-colors"
        aria-label="Dismiss news banner"
      >
        <X size={14} strokeWidth={2.5} />
      </button>
    </div>
  );
}
