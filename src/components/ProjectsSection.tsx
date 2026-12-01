import { useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowUpRight, Brain, ExternalLink, Film, Github, TrafficCone, Utensils, Users, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProjectCategory = "AI/ML" | "Web";
interface Project {
  title: string;
  problem: string;
  outcome: string;
  tech: string[];
  category: ProjectCategory;
  demo?: string;
  github?: string;
  icon: LucideIcon;
}

const projects: Project[] = [
  {
    title: "Dual Ambiguity Aware Multimodal Emotion Recognition",
    problem: "Recognizes emotion across audio and text using multimodal fusion.",
    outcome: "Streamlit app combining RoBERTa, Librosa, cross-modal attention, and gated fusion.",
    tech: ["Python", "PyTorch", "RoBERTa", "Transformers", "Librosa", "Streamlit", "NLP"],
    category: "AI/ML",
    demo: "https://hemanth-multimodal-emotion-recognition.streamlit.app/",
    github: "https://github.com/Hemanth998999/multimodal-emotion-recognition",
    icon: Activity,
  },
  {
    title: "Brain Tumor Detection (End-to-End)",
    problem: "Classifies MRI brain scans into four categories: Glioma, Meningioma, Pituitary, or No Tumor.",
    outcome: "EfficientNetB4 model deployed as a real-time Streamlit app with confidence scores and the existing 95%+ accuracy result.",
    tech: ["Python", "TensorFlow", "Keras", "EfficientNetB4", "Streamlit", "NumPy", "Pillow"],
    category: "AI/ML",
    demo: "https://brain-tumor-detection-hemanth.streamlit.app/",
    github: "https://github.com/Hemanth998999/brain-tumor-detection",
    icon: Brain,
  },
  {
    title: "Dining Portal",
    problem: "Brings menu browsing, dining reservations, and order tasks into a multi-page portal.",
    outcome: "Client-side app with cart, address handling, login, reviews, and reservations.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    demo: "https://hemanth998999.github.io/Dining-Portal/",
    github: "https://github.com/Hemanth998999/Dining-Portal",
    icon: Utensils,
  },
  {
    title: "Community Connect Hub",
    problem: "Helps people discover local events and services.",
    outcome: "Frontend platform with Firebase Authentication for login and registration.",
    tech: ["HTML", "CSS", "JavaScript", "Angular", "Firebase Authentication"],
    category: "Web",
    demo: "https://hemanth998999.github.io/Community-Connect-Hub/pages/community.html",
    github: "https://github.com/Hemanth998999/Community-Connect-Hub",
    icon: Users,
  },
  {
    title: "AI-Powered Traffic Sign Recognition",
    problem: "Recognizes and classifies traffic signs from the GTSRB dataset.",
    outcome: "Deep-learning classifier built around the German Traffic Sign Recognition Benchmark.",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
    category: "AI/ML",
    icon: TrafficCone,
  },
  {
    title: "Netflix Movie Recommendation System",
    problem: "Suggests movies using similarity between movie features and user preferences.",
    outcome: "Similarity-based recommendation model built with Pandas and Scikit-Learn.",
    tech: ["Python", "Pandas", "Scikit-Learn", "Machine Learning"],
    category: "AI/ML",
    icon: Film,
  },
];

const filters = ["All", "AI/ML", "Web"] as const;
type ProjectFilter = (typeof filters)[number];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const reduceMotion = useReducedMotion();
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  const setSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section id="work" className="section-shell section-alt scroll-mt-24">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-3">Built to be used.</h2>
          </div>
          <div className="filter-list" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <Button
                key={item}
                type="button"
                variant={filter === item ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`filter-button ${filter === item ? "filter-button-active" : ""}`}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>

        <div className="project-grid" aria-live="polite">
          {visibleProjects.map((project, index) => {
            const Icon = project.icon;
            const featured = filter === "All" && index === 0;
            return (
              <motion.article
                key={project.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : (index % 3) * 0.06 }}
                onPointerMove={setSpotlight}
                className={`project-card ${featured ? "project-card-featured" : ""}`}
              >
                <div className="project-card-topline">
                  <span className="project-icon"><Icon aria-hidden="true" size={22} strokeWidth={1.7} /></span>
                  <span className="eyebrow">{project.category}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-problem">{project.problem}</p>
                <div className="project-outcome">
                  <span className="eyebrow">Outcome</span>
                  <p>{project.outcome}</p>
                </div>
                <div className="project-tags" aria-label="Technologies">
                  {project.tech.map((technology) => <span className="tag-chip" key={technology}>{technology}</span>)}
                </div>
                <div className="project-links">
                  {project.github ? (
                    <Button asChild variant="ghost" size="sm">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github aria-hidden="true" /> Code <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  ) : <span className="code-coming">Code coming soon</span>}
                  {project.demo && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink aria-hidden="true" /> Live demo <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
