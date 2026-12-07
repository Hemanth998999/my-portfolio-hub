import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink, GraduationCap, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import certJavaFullstack from "@/assets/cert-java-fullstack.webp";
import certGoogleAiml from "@/assets/cert-google-aiml.webp";
import certAltairDs from "@/assets/cert-altair-datascience.webp";
import certChatgpt from "@/assets/cert-chatgpt-genai.webp";
import certBe10x from "@/assets/cert-be10x-workshop.webp";
import certGoogleCloud from "@/assets/cert-google-cloud.webp";
import certHexartAdvance from "@/assets/cert-hexart-advance.webp";
import certHexartFoundation from "@/assets/cert-hexart-foundation.webp";
import certMlConnect from "@/assets/cert-ml-connect.webp";
import certHackerrankProblem from "@/assets/cert-hackerrank-problem.webp";
import certHackerrankSql from "@/assets/cert-hackerrank-sql.webp";
import certUdemyMl from "@/assets/cert-udemy-ml.webp";
import certUdemyPython from "@/assets/cert-udemy-python.webp";
import certHackoverflow from "@/assets/cert-hackoverflow.webp";
import certBlackbucksAimlLT from "@/assets/cert-blackbucks-aiml-4month.webp";
import credlyEventDriven from "@/assets/credly-event-driven.png.asset.json";
import credlyAiFundamentals from "@/assets/credly-ibm-ai-foundations.png.asset.json";
import credlyTerraform from "@/assets/credly-terraform.png.asset.json";
import credlyNetwork from "@/assets/credly-google-network.png.asset.json";
import credlyAppDev from "@/assets/credly-app-dev-environment.png.asset.json";
import credlyLoadBalancing from "@/assets/credly-compute-load-balancing.png.asset.json";

interface Certificate {
  name: string;
  issuer: string;
  image?: string;
}

const certifications: { category: string; items: Certificate[] }[] = [
  {
    category: "Artificial Intelligence & Machine Learning",
    items: [
      { name: "AI & ML Engineer – 4 Month Long-Term Internship", issuer: "Blackbucks Education", image: certBlackbucksAimlLT },
      { name: "Machine Learning A-Z: AI, Python & R + ChatGPT (2024)", issuer: "Udemy", image: certUdemyMl },
      { name: "AI & Machine Learning Course (Google for Developers)", issuer: "EduSkills", image: certGoogleAiml },
      { name: "AI Advanced", issuer: "Hexart", image: certHexartAdvance },
      { name: "AI Foundation", issuer: "Hexart", image: certHexartFoundation },
      { name: "Generative AI / ChatGPT Certification", issuer: "Blackbuck", image: certChatgpt },
    ],
  },
  {
    category: "Programming & Development",
    items: [
      { name: "100 Days of Code: The Complete Python Pro Bootcamp", issuer: "Udemy", image: certUdemyPython },
      { name: "Java Full Stack Development Certificate", issuer: "Blackbuck", image: certJavaFullstack },
    ],
  },
  {
    category: "Data & Problem Solving",
    items: [
      { name: "SQL (Basic)", issuer: "HackerRank", image: certHackerrankSql },
      { name: "Problem Solving (Basic)", issuer: "HackerRank", image: certHackerrankProblem },
      { name: "Data Science Master (Altair RapidMiner)", issuer: "EduSkills", image: certAltairDs },
    ],
  },
  {
    category: "Cloud & Workshops",
    items: [
      { name: "Google Cloud Career Launchpad", issuer: "Google Cloud", image: certGoogleCloud },
      { name: "AI Tools Workshop", issuer: "Be10x", image: certBe10x },
      { name: "ML Connect Workshop", issuer: "SRKR ACE", image: certMlConnect },
    ],
  },
  {
    category: "Leadership & Achievements",
    items: [
      { name: "HackOverflow – Event Organizer", issuer: "SRKR Coding Club", image: certHackoverflow },
      { name: "Art Fusion – 1st Prize (Coin Collection Showcase)", issuer: "SRKR Event Organizing Cell" },
    ],
  },
];

const certificateDimensions: Record<string, { width: number; height: number }> = {
  [certBlackbucksAimlLT]: { width: 3200, height: 2131 },
  [certUdemyMl]: { width: 1600, height: 1190 },
  [certGoogleAiml]: { width: 1131, height: 1600 },
  [certHexartAdvance]: { width: 1600, height: 1131 },
  [certHexartFoundation]: { width: 1600, height: 1131 },
  [certChatgpt]: { width: 1600, height: 1065 },
  [certUdemyPython]: { width: 1600, height: 1190 },
  [certJavaFullstack]: { width: 1600, height: 1065 },
  [certHackerrankSql]: { width: 1600, height: 1219 },
  [certHackerrankProblem]: { width: 1600, height: 1219 },
  [certAltairDs]: { width: 1132, height: 1600 },
  [certGoogleCloud]: { width: 1600, height: 1237 },
  [certBe10x]: { width: 1600, height: 1067 },
  [certMlConnect]: { width: 1600, height: 1132 },
  [certHackoverflow]: { width: 1600, height: 1132 },
};

const credlyBadges = [
  { name: "Implement Event-Driven Messaging and Automation Workflows", issuer: "Google Cloud", date: "Oct 2026", image: credlyEventDriven.url },
  { name: "AI Fundamentals: Foundations for Understanding AI", issuer: "IBM SkillsBuild", date: "Jan 2026", image: credlyAiFundamentals.url },
  { name: "Build Infrastructure with Terraform on Google Cloud", issuer: "Google Cloud", date: "Aug 2024", image: credlyTerraform.url },
  { name: "Develop Your Google Cloud Network", issuer: "Google Cloud", date: "Aug 2024", image: credlyNetwork.url },
  { name: "Set Up an App Dev Environment on Google Cloud", issuer: "Google Cloud", date: "Aug 2024", image: credlyAppDev.url },
  { name: "Implement Load Balancing on Compute Engine", issuer: "Google Cloud", date: "Aug 2024", image: credlyLoadBalancing.url },
];

const CertificationsSection = () => {
  const [viewingCert, setViewingCert] = useState<Certificate | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!viewingCert) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setViewingCert(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [viewingCert]);

  return (
    <section id="education-certifications" className="section-shell scroll-mt-24">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Education &amp; credentials</p>
            <h2 className="section-title mt-3">Built on learning.</h2>
          </div>
          <p className="section-intro">Formal study, hands-on learning, and verified badges.</p>
        </div>

        <article className="education-record">
          <span className="education-icon"><GraduationCap aria-hidden="true" size={24} /></span>
          <div className="min-w-0">
            <p className="eyebrow">2026 · CGPA 8.76</p>
            <h3 className="mt-2 text-xl font-semibold text-foreground">B.Tech in Computer Science (AI &amp; ML)</h3>
            <p className="mt-1 text-sm text-muted-foreground">Sagi Rama Krishnam Raju Engineering College</p>
          </div>
          <span className="education-mark font-mono text-sm" aria-hidden="true">AI / ML</span>
        </article>

        <div className="credentials-block">
          <div className="credentials-block-heading">
            <div>
              <p className="eyebrow">Verified achievements</p>
              <h3 className="mt-2 text-2xl font-semibold text-foreground">Credly badges</h3>
            </div>
            <a href="https://www.credly.com/users/hemanth-yembuluri" target="_blank" rel="noopener noreferrer" className="text-link">
              View all <ExternalLink aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="credly-grid">
            {credlyBadges.map((badge, index) => (
              <motion.a
                key={badge.name}
                href="https://www.credly.com/users/hemanth-yembuluri"
                target="_blank"
                rel="noopener noreferrer"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.38, delay: reduceMotion ? 0 : (index % 3) * 0.04 }}
                className="credly-item"
              >
                <img src={badge.image} alt="" width={88} height={88} loading="lazy" decoding="async" className="credly-art" />
                <span className="min-w-0">
                  <span className="credly-name">{badge.name}</span>
                  <span className="credly-issuer">{badge.issuer}</span>
                  <span className="credly-date">{badge.date}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="certificate-groups">
          {certifications.map((group) => (
            <div key={group.category} className="certificate-group">
              <h3 className="eyebrow certificate-group-title">{group.category}</h3>
              <div className="certificate-list">
                {group.items.map((item) => (
                  <article key={item.name} className="certificate-item">
                    <Award aria-hidden="true" className="certificate-award" size={18} />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{item.issuer}</p>
                    </div>
                    {item.image && (
                      <Button type="button" variant="ghost" size="icon" aria-label={`View ${item.name}`} onClick={() => setViewingCert(item)} className="certificate-view-button">
                        <ZoomIn aria-hidden="true" />
                      </Button>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {viewingCert?.image && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="certificate-viewer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={viewingCert.name}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setViewingCert(null); }}
          >
            <div className="certificate-viewer-toolbar">
              <p className="font-display text-sm text-foreground">{viewingCert.name}</p>
              <Button ref={closeButtonRef} type="button" variant="outline" size="icon" aria-label="Close certificate viewer" onClick={() => setViewingCert(null)}>
                <X aria-hidden="true" />
              </Button>
            </div>
            <img
              src={viewingCert.image}
              alt={`${viewingCert.name} certificate`}
              width={certificateDimensions[viewingCert.image]?.width ?? 1600}
              height={certificateDimensions[viewingCert.image]?.height ?? 1200}
              decoding="async"
              className="certificate-viewer-image"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificationsSection;
