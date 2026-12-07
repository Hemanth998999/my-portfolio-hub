import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { CalendarDays, ChevronDown, ChevronUp, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const chapters = [
  {
    title: "The lab",
    copy: "I started in a research-lab setting, running open-source language models on a high-end AI workstation. I explored how different model families, datasets and quantization levels change speed, memory use and output quality.",
  },
  {
    title: "The sanity check",
    copy: "I then joined the memory team and helped validate a new laptop platform using a set of benchmark-driven workloads covering productivity, graphics and AI.",
  },
  {
    title: "The speed-grade study",
    copy: "I built and ran a set of real-world use cases to compare two memory speed grades on identical machines, capturing performance, power draw and memory bandwidth for every run, and organizing results, logs and evidence for the team. I also created a speech-to-text and text-to-speech workload that was added to the shared results dashboard.",
  },
  {
    title: "Beyond Windows",
    copy: "I ported the workload suite to Linux, finding open-source alternatives where Windows-only benchmarks could not run, and compared Windows and Linux behaviour on matched hardware.",
  },
];

const tools = [
  "llama.cpp", "vLLM", "GenAI-Perf", "Phoronix Test Suite", "Unigine Superposition",
  "MLPerf", "VTune", "Python", "Linux", "Windows",
];

const journeyStats = [
  { target: 8.76, decimals: 2, suffix: "", label: "B.Tech CGPA" },
  { target: 6, decimals: 0, suffix: "+", label: "AI & web projects" },
  { target: 5, decimals: 0, suffix: "", label: "Internships" },
  { target: 15, decimals: 0, suffix: "+", label: "Certifications & badges" },
];

const JourneyStat = ({ target, decimals, suffix, label }: (typeof journeyStats)[number]) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setValue(`${target.toFixed(decimals)}${suffix}`);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (current) => setValue(`${current.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [decimals, isInView, reduceMotion, suffix, target]);

  return (
    <div ref={ref} className="journey-stat">
      <p className="font-display text-2xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
};

const internships = [
  {
    title: "AI & Machine Learning Engineer Intern",
    organization: "IIDT Blackbuck",
    duration: "22 December 2025 – 21 April 2026",
    description: "Completed a 4-month, 16-week, 240-hour AI/ML engineering internship spanning analytics foundations, deep learning, NLP, model deployment and an individual capstone project.",
  },
  {
    title: "Data Science Master Virtual Intern",
    organization: "AICTE – EduSkills (Altair RapidMiner)",
    duration: "January 2026 – March 2026",
    description: "Structured training in data science, data preparation, visualization and machine-learning model building using RapidMiner.",
  },
  {
    title: "AI & Machine Learning Virtual Intern",
    organization: "AICTE – EduSkills (Google for Developers)",
    duration: "October 2025 – December 2025",
    description: "Foundational work with supervised learning, model evaluation strategies and practical AI application scenarios.",
  },
  {
    title: "Java Full Stack Virtual Intern",
    organization: "IIDT Blackbuck",
    duration: "May 2025 – July 2025",
    description: "Introductory training in Java programming, object-oriented principles and backend development workflows.",
  },
  {
    title: "Generative AI / ChatGPT Virtual Intern",
    organization: "IIDT Blackbuck",
    duration: "May 2024 – July 2024",
    description: "Training in generative AI tools, prompt engineering and AI-assisted productivity workflows.",
  },
];

const JourneySection = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const [showInternships, setShowInternships] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.getAttribute("data-chapter-index"));
          if (Number.isFinite(index)) setActiveChapter(index);
        });
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0 },
    );
    chapters.forEach((_, index) => {
      const element = document.getElementById(`journey-chapter-${index}`);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (index: number) => {
    const chapter = document.getElementById(`journey-chapter-${index}`);
    if (!chapter) return;
    chapter.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  };

  return (
    <section id="journey" className="section-shell scroll-mt-24">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">A field log</p>
            <h2 className="section-title mt-3 max-w-lg">Learning how AI workloads meet memory</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Software Developer (Contract) at Micron, via Dexian · July 2026 to present
            </p>
            <div className="mt-8 hidden border-l border-border pl-4 lg:block">
              <p className="eyebrow mb-4">Chapter progress</p>
              <ol className="space-y-3">
                {chapters.map((chapter, index) => (
                  <li key={chapter.title}>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => jumpToChapter(index)}
                      aria-current={activeChapter === index ? "step" : undefined}
                      className={`h-auto w-full justify-start whitespace-normal px-0 py-1 text-left ${
                        activeChapter === index ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      <span className={`mr-2 font-mono text-xs ${activeChapter === index ? "text-primary" : "text-muted-foreground"}`}>
                        0{index + 1}
                      </span>
                      {chapter.title}
                    </Button>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="space-y-3">
            {chapters.map((chapter, index) => (
              <motion.article
                id={`journey-chapter-${index}`}
                data-chapter-index={index}
                key={chapter.title}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.04 }}
                className={`journey-chapter ${activeChapter === index ? "journey-chapter-active" : ""}`}
              >
                <p className="eyebrow">Chapter 0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold text-foreground md:text-3xl">{chapter.title}</h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">{chapter.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 border-y border-border py-5">
          <p className="eyebrow mb-4">Tools in the workflow</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => <span className="tag-chip" key={tool}>{tool}</span>)}
          </div>
        </div>

        <div className="journey-stats" aria-label="Portfolio overview">
          {journeyStats.map((stat) => <JourneyStat key={stat.label} {...stat} />)}
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="eyebrow">Earlier chapters</p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">Internships &amp; training</h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-expanded={showInternships}
              aria-controls="internship-list"
              onClick={() => setShowInternships((shown) => !shown)}
              className="gap-2 border-border bg-transparent"
            >
              {showInternships ? "Show fewer" : "Show all"}
              {showInternships ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
            </Button>
          </div>
          {showInternships && (
            <motion.div
              id="internship-list"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="grid gap-x-10 md:grid-cols-2"
            >
              {internships.map((internship, index) => (
                <article className="border-b border-border py-6" key={internship.title}>
                  <p className="eyebrow">Internship 0{index + 1}</p>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">{internship.title}</h4>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><GraduationCap size={14} />{internship.organization}</span>
                    <span className="inline-flex items-center gap-1"><CalendarDays size={14} />{internship.duration}</span>
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{internship.description}</p>
                </article>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;