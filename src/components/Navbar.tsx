import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Companies", href: "#companies" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = navLinks.map((link) => link.href.slice(1));

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();

  // Scroll so the section starts just below the fixed navbar.
  // An empty id scrolls back to the top. Returns false if the section is missing.
  const scrollToId = useCallback((id: string, smooth = true) => {
    const behavior: ScrollBehavior =
      smooth && !reducedMotion() ? "smooth" : "auto";
    if (!id) {
      window.scrollTo({ top: 0, behavior });
      return true;
    }
    const el = document.getElementById(id);
    if (!el) return false;
    const navHeight = navRef.current?.offsetHeight ?? 80;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight + 1;
    window.scrollTo({ top, behavior });
    return true;
  }, []);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.slice(1);
    if (scrollToId(id)) {
      e.preventDefault();
      history.pushState(
        null,
        "",
        id ? href : window.location.pathname + window.location.search,
      );
    }
    setOpen(false);
  };

  // Scroll state + scroll-spy for the active link
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);

      const navHeight = navRef.current?.offsetHeight ?? 80;
      const line = navHeight + window.innerHeight * 0.3;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const last = sectionIds[sectionIds.length - 1];
      if (atBottom && document.getElementById(last)) current = last;
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Opening the site on a #section link: land below the navbar, not under it
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => scrollToId(id, false), 150);
    return () => window.clearTimeout(t);
  }, [scrollToId]);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-primary-foreground/10 bg-primary/95 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-primary/80 backdrop-blur-md"
      }`}>
      <div className="container mx-auto flex h-16 items-center justify-between px-6 md:h-20 md:px-12 lg:px-20">
        <a
          href="#"
          onClick={(e) => handleNav(e, "#")}
          aria-label="Back to top"
          className={`font-display text-xl font-bold tracking-wide text-primary-foreground md:text-2xl ${focusRing}`}>
          RC<span className="text-gradient-gold">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${focusRing} ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                }`}>
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "#contact")}
            className={`rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:shadow-soft ${focusRing}`}>
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`text-primary-foreground md:hidden ${focusRing}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-primary-foreground/10 bg-primary md:hidden">
            <div className="flex flex-col px-6 pb-6 pt-2">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`border-b border-primary-foreground/10 py-3.5 text-lg transition-colors ${focusRing} ${
                      isActive
                        ? "font-semibold text-accent"
                        : "text-primary-foreground/80 hover:text-accent"
                    }`}>
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleNav(e, "#contact")}
                className={`mt-5 rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground ${focusRing}`}>
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading progress, drawn along the bottom edge like a dimension line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent"
      />
    </nav>
  );
};

export default Navbar;
