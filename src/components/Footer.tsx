import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scroll-to-section";

const Footer = () => (
  <footer className="site-footer">
    <div className="section-container footer-inner">
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Hemanth Yembuluri</p>
      <div className="footer-actions">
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
          <a href="mailto:hemanthyembuluri777@gmail.com" aria-label="Email"><Mail aria-hidden="true" /></a>
        </Button>
        <Button type="button" variant="ghost" size="icon" className="social-button" aria-label="Back to top" onClick={() => scrollToSection("hero", 0)}>
          <ArrowUp aria-hidden="true" />
        </Button>
      </div>
    </div>
  </footer>
);

export default Footer;
