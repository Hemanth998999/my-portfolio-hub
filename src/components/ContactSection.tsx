import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const contacts = [
  { icon: Mail, label: "Email", value: "hemanthyembuluri777@gmail.com", href: "mailto:hemanthyembuluri777@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Venkata Satya Narasimha", href: "https://www.linkedin.com/in/yembuluri-h-n-venkata-satya-narasimha-0719192a4/" },
  { icon: Github, label: "GitHub", value: "Hemanth998999", href: "https://github.com/Hemanth998999" },
];

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const reduceMotion = useReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast({ title: "Please check your inputs", description: result.error.errors[0].message, variant: "destructive" });
      return;
    }
    const { name, email, message } = result.data;
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    window.location.href = `mailto:hemanthyembuluri777@gmail.com?subject=${subject}&body=${body}`;
    toast({ title: "Opening your email client", description: "Your message is ready to send." });
  };

  return (
    <section id="contact" className="section-shell section-alt scroll-mt-24">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="section-title mt-3">Contact.</h2>
          </div>
          <p className="section-intro">Happy to talk about GenAI workloads, inference performance, or collaborations.</p>
        </div>

        <div className="contact-grid">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
            className="contact-links"
          >
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="contact-link"
                >
                  <Icon aria-hidden="true" size={19} />
                  <span className="min-w-0">
                    <span className="eyebrow block">{contact.label}</span>
                    <span className="contact-value">{contact.value}</span>
                  </span>
                </a>
              );
            })}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
            className="contact-form"
          >
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <Input id="contact-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" maxLength={100} className="contact-input" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <Input id="contact-email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" maxLength={255} className="contact-input" />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <Textarea id="contact-message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="What would you like to say?" rows={4} maxLength={1000} className="contact-input resize-y" />
            </div>
            <Button type="submit" variant="premium" className="w-full justify-between">
              Send message <Send aria-hidden="true" />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
