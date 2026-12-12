import Lenis from "lenis";
import { useEffect, useState } from "react";
import { ContactModal } from "./components/ContactModal";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { HeroStage } from "./components/HeroStage";
import { Navbar } from "./components/Navbar";
import { ProductsSection } from "./components/ProductsSection";
import { ServicesSection } from "./components/ServicesSection";
import { TeamSection } from "./components/TeamSection";

export function App() {
  const [isSolidNav, setIsSolidNav] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState("general");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);
    return () => mq.removeEventListener("change", onMqChange);
  }, []);

  // Silky Lenis inertia smooth scrolling matching reference site pacing
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a[href^='#']") as
        | HTMLAnchorElement
        | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = document.querySelector(hash);
      if (dest) {
        e.preventDefault();
        lenis.scrollTo(dest as HTMLElement, { offset: -24 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // Toggle frosted solid header once scrolled near Services sheet
  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("hero");
      const threshold = heroEl ? heroEl.offsetHeight - window.innerHeight * 0.88 : window.innerHeight;
      setIsSolidNav(window.scrollY > threshold);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openContact = (topic = "general") => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5FAFF] text-[#0B2147] selection:bg-[#FF5C5C] selection:text-white">
      <Navbar isSolid={isSolidNav} onOpenContact={openContact} />

      <main>
        <HeroStage reducedMotion={reducedMotion} />
        <ServicesSection onSelectService={openContact} />
        <ProductsSection onOpenContact={openContact} />
        <TeamSection />
        <FaqSection onOpenContact={openContact} />
      </main>

      <FooterSection onOpenContact={openContact} />

      <ContactModal
        open={contactOpen}
        initialTopic={contactTopic}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
