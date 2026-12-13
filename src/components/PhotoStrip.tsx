import worldMap from "@/assets/admissions-strip/01_world-map.webp";
import practicalLife from "@/assets/admissions-strip/02_practical-life.webp";
import smile from "@/assets/admissions-strip/03_smile.webp";
import tongs from "@/assets/admissions-strip/04_tongs.webp";
import friends from "@/assets/admissions-strip/05_friends.webp";
import garden from "@/assets/admissions-strip/06_garden.webp";
import shelfWork from "@/assets/admissions-strip/07_shelf-work.webp";
import slate from "@/assets/admissions-strip/08_slate.webp";
import pouring from "@/assets/admissions-strip/09_pouring.webp";
import toddlerGuide from "@/assets/admissions-strip/10_toddler-guide.webp";
import cards from "@/assets/admissions-strip/11_cards.webp";
import happy from "@/assets/admissions-strip/12_happy.webp";
import team from "@/assets/admissions-strip/13_team.webp";
import musicTime from "@/assets/admissions-strip/14_music-time.webp";

type Photo = { src: string; alt: string; wide?: boolean };

// Photos already used elsewhere on the site, resized to 560 px tall for this strip.
const PHOTOS: Photo[] = [
  { src: worldMap, alt: "A child working with the Montessori world map puzzle" },
  { src: practicalLife, alt: "Two children doing practical life work at low tables", wide: true },
  { src: smile, alt: "A smiling boy in the Montessori classroom" },
  { src: tongs, alt: "A girl sorting with tongs, building hand control" },
  { src: friends, alt: "Four friends in front of the rainbow classroom board", wide: true },
  { src: garden, alt: "A teacher and child talking in the school garden" },
  { src: shelfWork, alt: "A girl choosing work from the classroom shelf" },
  { src: slate, alt: "Three boys writing on a slate together", wide: true },
  { src: pouring, alt: "A teacher showing a child how to pour carefully" },
  { src: toddlerGuide, alt: "A teacher guiding a toddler in the classroom" },
  { src: cards, alt: "A boy working with picture cards" },
  { src: happy, alt: "A happy toddler sitting on the classroom mat" },
  { src: team, alt: "The all-women teaching team of Aspen Montessori House", wide: true },
  { src: musicTime, alt: "Children dancing together at music time", wide: true },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-3 md:gap-4 pr-3 md:pr-4" aria-hidden={hidden || undefined}>
      {PHOTOS.map((p) => (
        <li
          key={p.src}
          className={`h-48 md:h-64 shrink-0 overflow-hidden rounded-2xl bg-muted ${p.wide ? "aspect-[4/3]" : "aspect-[3/4]"}`}
        >
          <img
            src={p.src}
            alt={hidden ? "" : p.alt}
            loading="eager"
            {...{ fetchpriority: "low" }}
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Edge-to-edge strip of school photos that scrolls by itself in a loop.
 * The row is rendered twice and moved by exactly one row's width, so the loop
 * has no jump. It pauses on hover or touch-hold, and people who ask their
 * device for reduced motion get a still row they can swipe instead.
 */
export default function PhotoStrip({ label }: { label: string }) {
  return (
    <section
      aria-label={label}
      className="photo-strip relative mx-[calc(50%-50vw)] w-screen overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <div className="photo-strip-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
