import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

const categories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

const countFor = (cat: string) =>
  cat === "All"
    ? projects.length
    : projects.filter((p) => p.category === cat).length;

// Asymmetric rhythm on large screens: wide/narrow, narrow/wide, repeat.
// A last card left alone in its row spans the full width instead.
const lgSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

const spanFor = (index: number, total: number) =>
  index === total - 1 && index % 2 === 0
    ? "md:col-span-2 lg:col-span-12"
    : lgSpans[index % 4];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

const ProjectsSection = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);
  const featured = filtered.find((p) => p.featured);
  const rest = featured ? filtered.filter((p) => p !== featured) : filtered;

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="bg-section-alt py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          {/* Heading */}
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-4xl font-bold text-foreground md:text-6xl">
              Selected projects
            </h2>
            <p className="max-w-sm text-muted-foreground md:text-right">
              Infrastructure that defines skylines and connects communities.
            </p>
          </div>

          {/* Category filter */}
          <div
            className="mb-12 flex gap-6 overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mb-16 md:gap-8"
            role="group"
            aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(cat)}
                  className={`-mb-px shrink-0 border-b-2 pb-3 text-sm font-medium transition-colors ${focusRing} ${
                    isActive
                      ? "border-accent text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}>
                  {cat}
                  <span className="ml-1.5 text-xs tabular-nums text-muted-foreground">
                    {countFor(cat)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured project */}
          {featured && (
            <motion.article
              key={featured.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-14 md:mb-20">
              <Link
                to={`/projects/${featured.slug}`}
                className={`group grid gap-6 lg:grid-cols-12 lg:gap-10 ${focusRing}`}>
                <div className="relative h-72 overflow-hidden rounded-lg bg-secondary sm:h-96 lg:col-span-8 lg:h-[30rem]">
                  <img
                    src={featured.images[0]}
                    alt={featured.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {featured.category}
                  </span>
                </div>

                <div className="flex flex-col justify-end lg:col-span-4">
                  <div className="border-t-2 border-foreground/80 pt-4">
                    <div className="mb-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {featured.location}
                      </span>
                      <span className="tabular-nums">{featured.year}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
                      {featured.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {featured.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-accent">
                      {featured.metrics}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      View project
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          )}

          {/* Project grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
            <AnimatePresence mode="popLayout" initial={false}>
              {rest.map((project, i) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={spanFor(i, rest.length)}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`group block ${focusRing}`}>
                    <div className="relative h-72 overflow-hidden rounded-lg bg-secondary sm:h-80 lg:h-[26rem]">
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {project.category}
                      </span>
                    </div>

                    {/* Title block, in the manner of a drawing sheet */}
                    <div className="mt-4 border-t-2 border-foreground/80 pt-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="flex items-center gap-1.5 font-display text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                          {project.title}
                          <ArrowUpRight
                            size={18}
                            className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                          />
                        </h3>
                        <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                          {project.year}
                        </span>
                      </div>
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin size={14} />
                        {project.location}
                      </p>
                      <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                      <p className="mt-3 text-sm font-semibold text-accent">
                        {project.metrics}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ProjectsSection;
