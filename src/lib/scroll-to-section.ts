export const scrollToSection = (id: string, headerOffset = 88): HTMLElement | null => {
  const target = document.getElementById(id);
  if (!target) return null;

  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.history.replaceState(null, "", `#${id}`);
  window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  return target;
};