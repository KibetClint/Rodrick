import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import project1 from "@/assets/p1.jpg";
import project2 from "@/assets/p21.png";
import project3 from "@/assets/p3.png";
import project4 from "@/assets/p4.png";
import project5 from "@/assets/p5.png";
import project6 from "@/assets/p6.png";
import project7 from "@/assets/p7.png";
import officeTowers from "@/assets/kigali-office-towers-1.jpg";
import apartmentTower from "@/assets/kigali-apartment-tower-1.jpg";
import headshot from "@/assets/headshot.png";

const featuredProjects = [
  {
    src: apartmentTower,
    title: "Kigali Apartment Tower",
    location: "Kigali, Rwanda",
    category: "Residential",
    description:
      "24-storey residential tower with 120 apartments above a five-level parking podium, a ground-floor reception, restaurant and retail, and a pool terrace with gym and coworking space.",
  },
  {
    src: officeTowers,
    title: "Kigali Office Towers",
    location: "Kigali, Rwanda",
    category: "Commercial",
    description:
      "Twin office towers rising to 32 levels over four basements, with a retail ground floor, structured parking, a landscaped podium, a sky restaurant and a bridge link to the adjacent commercial towers.",
  },
  {
    src: project1,
    title: "Promenade Mall",
    location: "Mombasa, Kenya",
    category: "Commercial",
    description:
      "Multipurpose mall — concept & preliminary design, technical design of foundations, building frame, slabs, retaining walls, underground water tanks, and steel trusses.",
  },
  {
    src: project2,
    title: "Reflection Villas",
    location: "Nairobi, Kenya",
    category: "Residential",
    description:
      "6-unit modern residential development — full structural design, concept through technical design of all RC, masonry and steel elements.",
  },
  {
    src: project3,
    title: "Vision City",
    location: "Kigali, Rwanda",
    category: "Mixed-Use",
    description:
      "Major mixed-use urban development involving structural engineering, roads, drainage, and utility infrastructure.",
  },
  {
    src: project4,
    title: "Erbil Airport Cargo Terminal",
    location: "Erbil, Iraq",
    category: "Aviation",
    description:
      "Air cargo terminal concept design — structural design and civil engineering works at Erbil International Airport.",
  },
  {
    src: project5,
    title: "UGHE Campus",
    location: "Butaro, Rwanda",
    category: "Institutional",
    description:
      "University of Global Health Equity campus — structural and civil engineering for academic and residential facilities.",
  },
  {
    src: project6,
    title: "Catchup",
    location: "Kigali, Rwanda",
    category: "Mixed-Use",
    description:
      "Mixed-use development featuring residential and commercial spaces with modern structural design and sustainable infrastructure.",
  },
  {
    src: project7,
    title: "Kigali Finance Square",
    location: "Kigali, Rwanda",
    category: "Commercial",
    description:
      "28-storey office tower, 26-storey hotel tower, and 7-storey conference block with post-tension slabs and suspended swimming pool.",
  },
];

const SLIDE_SECONDS = 6;

const countryCount = new Set(
  featuredProjects.map((p) => p.location.split(",").pop()!.trim()),
).size;

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = featuredProjects.length;
  const project = featuredProjects[current];

  const step = (dir: number) =>
    setCurrent((prev) => (prev + dir + total) % total);

  // Keep the active thumbnail visible when the strip scrolls sideways (mobile).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[current];
    if (!strip || !thumb) return;
    const target =
      thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({
      left: target,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [current, reduceMotion]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}>
      {/* Progress animation for the active slide */}
      <style>{`@keyframes hero-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      {/* Full-bleed project images, cross-faded */}
      <div className="absolute inset-0 -z-10">
        {featuredProjects.map((p, i) => (
          <img
            key={p.title}
            src={p.src}
            alt={i === current ? `${p.title}, ${p.location}` : ""}
            aria-hidden={i !== current}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Scrims keep text legible on any photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      {/* Intro: who the work belongs to, kept small */}
      <div className="container mx-auto flex items-start justify-between gap-6 px-6 pt-24 md:px-12 md:pt-28 lg:px-20">
        <div className="flex items-center gap-3">
          <img
            src={headshot}
            alt=""
            className="h-11 w-11 rounded-full border border-white/40 bg-secondary object-cover"
          />
          <h1 className="leading-tight">
            <span className="block font-display text-lg font-bold">
              Rodrick
            </span>
            <span className="block text-sm text-white/70">
              Civil &amp; structural engineer
            </span>
          </h1>
        </div>
        <p className="hidden max-w-[16rem] text-right text-sm leading-snug text-white/70 sm:block">
          {total} featured projects across {countryCount} countries in East
          Africa and the Middle East.
        </p>
      </div>

      {/* Featured project */}
      <div className="container mx-auto mt-auto px-6 pb-8 pt-16 md:px-12 lg:px-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="min-h-[15rem] max-w-2xl md:min-h-[17rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.35 }}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {project.category}
                  </span>
                  <span className="text-sm text-white/80">
                    {project.location}
                  </span>
                </div>
                <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-7xl">
                  {project.title}
                </h2>
                <p className="mt-4 line-clamp-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                  {project.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:shadow-elegant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                See all projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition-all hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Get in touch
              </a>
            </div>
          </div>

          {/* Prev / next */}
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Project index: every project stays one tap away */}
      <div className="border-t border-white/15 bg-black/40 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 md:px-12 lg:px-20">
          <div
            ref={stripRef}
            className="flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featuredProjects.map((p, i) => {
              const active = i === current;
              return (
                <button
                  key={p.title}
                  ref={(el) => {
                    thumbRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Show ${p.title}`}
                  aria-current={active}
                  className={`group w-28 shrink-0 snap-start text-left transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-36 lg:w-0 lg:flex-1 ${
                    active ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}>
                  <div className="aspect-[16/10] overflow-hidden rounded-md bg-secondary">
                    <img
                      src={p.src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Timer track */}
                  <div className="relative mt-2 h-0.5 overflow-hidden rounded-full bg-white/25">
                    {active && (
                      <span
                        key={current}
                        className="absolute inset-0 origin-left bg-accent"
                        style={
                          reduceMotion
                            ? undefined
                            : {
                                animation: `hero-progress ${SLIDE_SECONDS}s linear forwards`,
                                animationPlayState: paused
                                  ? "paused"
                                  : "running",
                              }
                        }
                        onAnimationEnd={
                          reduceMotion ? undefined : () => step(1)
                        }
                      />
                    )}
                  </div>
                  <p className="mt-1.5 truncate text-xs font-medium text-white/90">
                    {p.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
