import { useEffect, useRef, useState, type PointerEvent } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll-to-section";
import ProfileAvatar from "./ProfileAvatar";
import MemoryGridCanvas from "./MemoryGridCanvas";
import { useIsMobile } from "@/hooks/use-mobile";

const ROLES = ["GenAI & AI inference", "Performance benchmarking", "Deep learning", "Full-stack"];
const STATS = [
  { target: 8.76, decimals: 2, suffix: "", label: "B.Tech CGPA" },
  { target: 6, decimals: 0, suffix: "+", label: "AI & web projects" },
  { target: 5, decimals: 0, suffix: "", label: "Internships" },
  { target: 15, decimals: 0, suffix: "+", label: "Certifications & badges" },
];

const AnimatedStat = ({ target, decimals, suffix, label }: (typeof STATS)[number]) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(reduceMotion ? `${target.toFixed(decimals)}${suffix}` : `0${decimals ? `.${"0".repeat(decimals)}` : ""}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setValue(`${target.toFixed(decimals)}${suffix}`);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.15,
      ease: "easeOut",
      onUpdate: (current) => setValue(`${current.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [decimals, inView, reduceMotion, suffix, target]);

  return (
    <div ref={ref} className="stat-line">
      <p className="font-display text-2xl font-semibold text-foreground md:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
};

const renderName = (word: string, startDelay: number, reduceMotion: boolean) =>
  Array.from(word).map((letter, index) => (
    <motion.span
      key={`${word}-${index}`}
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : startDelay + index * 0.035 }}
      className="inline-block"
    >
      {letter === " " ? "\u00a0" : letter}
    </motion.span>
  ));

const HeroSection = () => {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState(ROLES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setRoleText(ROLES[0]);
      return;
    }
    const role = ROLES[roleIndex];
    const finishedTyping = !deleting && roleText === role;
    const delay = finishedTyping ? 1450 : deleting ? 38 : 72;
    const timer = window.setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
      } else if (deleting && roleText.length === 0) {
        setDeleting(false);
        setRoleIndex((current) => (current + 1) % ROLES.length);
      } else {
        setRoleText(deleting ? role.slice(0, roleText.length - 1) : role.slice(0, roleText.length + 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, reduceMotion, roleIndex, roleText]);

  const moveMagnetically = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mag-x", `${(event.clientX - bounds.left - bounds.width / 2) * 0.08}px`);
    event.currentTarget.style.setProperty("--mag-y", `${(event.clientY - bounds.top - bounds.height / 2) * 0.08}px`);
  };

  const resetMagnet = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--mag-x", "0px");
    event.currentTarget.style.setProperty("--mag-y", "0px");
  };

  const jumpToWork = (event: PointerEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection("work");
  };

  const jumpToJourney = (event: PointerEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSection("journey");
  };

  return (
    <section id="hero" className="hero-section scroll-mt-24">
      <MemoryGridCanvas />
      <div className="hero-grid-wash" aria-hidden="true" />
      <div className="hero-layout">
        <div className="hero-copy">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
            className="status-pill"
          >
            <span className="status-dot" aria-hidden="true" />
            Software Developer @ Micron · Hyderabad
          </motion.p>

          <h1 className="hero-name" aria-label="Hemanth Yembuluri">
            <span className="block text-foreground">{renderName("Hemanth", 0.08, Boolean(reduceMotion))}</span>
            <span className="block text-gradient-spectrum">{renderName("Yembuluri", 0.42, Boolean(reduceMotion))}</span>
          </h1>

          <p className="hero-role" aria-label="GenAI and AI inference, performance benchmarking, deep learning, full-stack">
            <span className="eyebrow mr-3">Focus</span>
            <span aria-hidden="true" className="min-w-0">{roleText}<span className="role-caret" /></span>
          </p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.5 }}
            className="hero-description"
          >
            I build and benchmark GenAI workloads, analysing how LLM inference performs on real hardware. B.Tech in AI &amp; ML (2026), with hands-on projects in deep learning, NLP and computer vision.
          </motion.p>

          <div className="hero-actions">
            <Button asChild variant="premium" size="lg" className="magnetic-button">
              <a
                href="/My_Resume.pdf"
                download="Venkata_Satya_Narasimha_Resume.pdf"
                onPointerMove={moveMagnetically}
                onPointerLeave={resetMagnet}
              >
                <Download aria-hidden="true" /> Download resume
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-border bg-transparent">
              <a href="#work" onClick={jumpToWork}>
                View work <MoveUpRight aria-hidden="true" />
              </a>
            </Button>
            <div className="hero-socials" aria-label="Social links">
              <Button asChild variant="ghost" size="icon" className="social-button">
                <a href="https://github.com/Hemanth998999" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className="social-button">
                <a href="https://www.linkedin.com/in/yembuluri-h-n-venkata-satya-narasimha-0719192a4/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="icon" className="social-button">
                <a href="mailto:hemanthyembuluri777@gmail.com" aria-label="Email">
                  <Mail aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.18 }}
          className="hero-portrait-column"
        >
          <div className="portrait-caption">
            <span className="eyebrow">AI workloads</span>
            <span className="font-mono text-xs text-muted-foreground">01 / 04</span>
          </div>
          <ProfileAvatar size={isMobile ? 230 : 350} className="hero-profile" />
          <div className="portrait-footnote">
            <span className="portrait-rule" aria-hidden="true" />
            <span className="font-mono text-xs text-muted-foreground">Performance · Memory · Models</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-bottom-row">
        <div className="hero-stats">
          {STATS.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
        </div>
        <motion.a
          href="#journey"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.8 }}
          onClick={jumpToJourney}
          className="scroll-cue"
          aria-label="Scroll to Journey"
        >
          <span className="eyebrow">Scroll to explore</span>
          <ArrowDown aria-hidden="true" size={17} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
