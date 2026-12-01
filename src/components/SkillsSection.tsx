import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, Cpu, Gauge, Wrench, type LucideIcon } from "lucide-react";

type Skill = { name: string; featured?: boolean };
interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "GenAI & Inference",
    icon: Gauge,
    skills: [
      { name: "LLM Inference", featured: true },
      { name: "Performance Benchmarking", featured: true },
      { name: "llama.cpp" }, { name: "vLLM" }, { name: "GenAI-Perf" }, { name: "Throughput & Latency Analysis" },
    ],
  },
  {
    title: "ML & Deep Learning",
    icon: BrainCircuit,
    skills: [
      { name: "Machine Learning", featured: true }, { name: "Deep Learning", featured: true },
      { name: "Transfer Learning" }, { name: "NLP", featured: true }, { name: "Transformers" },
      { name: "Multimodal Learning" }, { name: "Audio Processing" }, { name: "CNN" }, { name: "RNN" },
      { name: "LSTM" }, { name: "GRU" }, { name: "K-Means Clustering" }, { name: "PCA" },
      { name: "Reinforcement Learning" }, { name: "Explainable AI (SHAP, LIME)" },
      { name: "Business Analytics" }, { name: "Data Analysis" }, { name: "Data Preprocessing" },
      { name: "Model Evaluation" }, { name: "Hyperparameter Tuning" }, { name: "Feature Engineering" },
      { name: "Model Deployment" }, { name: "TensorFlow", featured: true }, { name: "Keras" },
      { name: "PyTorch", featured: true }, { name: "Hugging Face" }, { name: "RoBERTa" },
      { name: "Librosa" }, { name: "Scikit-Learn" }, { name: "Pandas" }, { name: "NumPy" },
      { name: "Matplotlib" }, { name: "Pillow" },
    ],
  },
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "Python", featured: true }, { name: "Java" }, { name: "C" }, { name: "JavaScript" }, { name: "SQL" },
    ],
  },
  {
    title: "Web",
    icon: Code2,
    skills: [
      { name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }, { name: "React" },
      { name: "TypeScript" }, { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub" }, { name: "Git LFS" }, { name: "Google Colab" }, { name: "Jupyter Notebook" },
      { name: "VS Code" }, { name: "Linux" }, { name: "Streamlit" }, { name: "Streamlit Cloud" },
      { name: "MongoDB" }, { name: "MySQL" }, { name: "ChatGPT" }, { name: "GitHub Copilot" },
      { name: "Lovable" }, { name: "Claude / AI Assistants" }, { name: "Prompt Engineering" },
    ],
  },
];

const SkillsSection = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section id="skills" className="section-shell scroll-mt-24">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">The working set</p>
            <h2 className="section-title mt-3">Skills in the stack.</h2>
          </div>
          <p className="section-intro">A practical toolkit across inference, machine learning, software, and systems.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : (index % 3) * 0.05 }}
                className={`skill-tile ${index === 1 ? "skill-tile-wide" : ""}`}
              >
                <div className="skill-tile-heading">
                  <span className="skill-icon"><Icon aria-hidden="true" size={20} /></span>
                  <h3>{group.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill.name} className={`skill-chip ${skill.featured ? "skill-chip-featured" : ""}`}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
