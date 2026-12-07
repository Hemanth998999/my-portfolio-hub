import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll-to-section";

const links = [
  { label: "Journey", id: "journey" },
  { label: "Work", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Education & Certifications", id: "education-certifications" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = ["hero", ...links.map((link) => link.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-34% 0px -56% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.requestAnimationFrame(() => firstLinkRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent | globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown as EventListener);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown as EventListener);
    };
  }, [open]);

  const navigate = (id: string) => {
    setOpen(false);
    window.requestAnimationFrame(() => {
      const target = scrollToSection(id);
      if (!target) return;
      const heading = target.querySelector<HTMLElement>("h1, h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      navigate(id);
    }
  };

  const handleBackdropClick = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { y: -48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="site-header"
      >
        <div className="site-header-inner">
          <a
            href="#hero"
            className="wordmark"
            onClick={(event) => { event.preventDefault(); navigate("hero"); }}
            aria-label="Hemanth Yembuluri, back to top"
          >
            HY<span className="wordmark-dot">.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => { event.preventDefault(); navigate(link.id); }}
                aria-current={active === link.id ? "location" : undefined}
                className={`nav-link ${active === link.id ? "nav-link-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            ref={toggleRef}
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="menu-toggle md:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) handleBackdropClick(); }}
            onTouchStart={(event) => { if (event.target === event.currentTarget) handleBackdropClick(); }}
          >
            <motion.nav
              id="mobile-navigation"
              ref={panelRef}
              aria-label="Mobile navigation"
              className="mobile-menu-panel"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
            >
              <div className="mobile-menu-heading">
                <span className="eyebrow">Navigate</span>
                <Button type="button" variant="ghost" size="icon" aria-label="Close navigation menu" onClick={handleBackdropClick}>
                  <X aria-hidden="true" />
                </Button>
              </div>
              <div className="mobile-menu-links">
                {links.map((link, index) => (
                  <a
                    key={link.id}
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={`#${link.id}`}
                    onClick={(event) => { event.preventDefault(); navigate(link.id); }}
                    onKeyDown={(event) => handleKeyDown(event, link.id)}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`mobile-menu-link ${active === link.id ? "mobile-menu-link-active" : ""}`}
                  >
                    <span className="font-mono text-sm text-muted-foreground">0{index + 1}</span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
              <p className="mobile-menu-footnote">GenAI workloads · AI inference performance</p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
