import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "../data/siteContent";

interface ProductsSectionProps {
  onOpenContact: (topic?: string) => void;
}

export function ProductsSection({ onOpenContact }: ProductsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const stages = SITE_CONTENT.productsSection.stages;

  // Step smoothly through the 3 stages as user scrolls across the section
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(el.offsetHeight - window.innerHeight * 0.45, 1);
      const passed = Math.min(Math.max(window.innerHeight * 0.45 - rect.top, 0), total);
      const ratio = passed / total;
      const idx = ratio < 0.34 ? 0 : ratio < 0.68 ? 1 : 2;
      setActiveStage(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentStage = stages[activeStage] ?? stages[0];

  return (
    <section
      id="products"
      ref={sectionRef}
      className="section-sheet z-[11] bg-[#102D55] px-[6vw] py-28 text-white lg:py-36"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Header in ocean blue #102D55 with neon coral #FF5C5C highlights */}
        <div className="mb-16 lg:mb-20">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5C5C]" />
            <span className="font-dot text-[12px] font-extrabold tracking-[0.22em] text-[#FF5C5C]">
              {SITE_CONTENT.productsSection.eyebrow}
            </span>
          </div>
          <h2 className="text-[clamp(3.5rem,10.5vw,9.2rem)] font-normal leading-[1.0] tracking-[-0.04em] text-white">
            {SITE_CONTENT.productsSection.heading}
          </h2>
          <p className="mt-4 text-[16px] font-normal tracking-[0.02em] text-white/75">
            {SITE_CONTENT.productsSection.subheading}
          </p>
        </div>

        {/* Two-column product reveal + interactive stage card */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-[5vw]">
          <div>
            <span className="font-dot text-[12px] font-extrabold tracking-[0.18em] text-[#FF5C5C]">
              {SITE_CONTENT.productsSection.productLabel}
            </span>
            <h3 className="mt-3 text-[clamp(2rem,4vw,3.3rem)] font-normal leading-[1.06] tracking-[-0.035em] text-white">
              {SITE_CONTENT.productsSection.productTitle}
            </h3>
            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.6] tracking-[0.02em] text-white/78">
              {SITE_CONTENT.productsSection.productDescription}
            </p>

            <div className="mt-8 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onOpenContact("product-early-access")}
                className="group inline-flex h-[46px] cursor-pointer items-center gap-3.5 rounded-full bg-[#FF5C5C] pl-5 pr-1.5 text-[12.5px] font-semibold tracking-[0.06em] text-white transition-all duration-200 hover:bg-[#F5FAFF] hover:text-[#0B2147]"
              >
                <span>{SITE_CONTENT.productsSection.primaryCta}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2147] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight size={15} strokeWidth={2.2} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenContact("product-roadmap")}
                className="group inline-flex h-[46px] cursor-pointer items-center gap-3.5 rounded-full bg-white pl-5 pr-1.5 text-[12.5px] font-semibold tracking-[0.06em] text-[#0B2147] transition-all duration-200 hover:bg-[#F5FAFF]"
              >
                <span>{SITE_CONTENT.productsSection.secondaryCta}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2147] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </span>
              </button>
            </div>
          </div>

          {/* Right interactive stage showcase card (scroll-driven + clickable steps) */}
          <div className="rounded-[26px] border border-white/15 bg-white p-7 text-[#0B2147] shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-all duration-300 sm:p-10">
            <div className="flex items-center justify-between gap-4 border-b border-[#0B2147]/10 pb-5">
              <span className="font-dot text-[11.5px] font-extrabold tracking-[0.18em] text-[#1E82E0]">
                {currentStage.badge}
              </span>

              <div className="flex items-center gap-2" role="tablist" aria-label="Product build stages">
                {stages.map((st, index) => (
                  <button
                    key={st.badge}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === index}
                    aria-label={`Stage ${index + 1}`}
                    onClick={() => setActiveStage(index)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      activeStage === index
                        ? "w-7 bg-[#102D55]"
                        : "w-2.5 bg-[#0B2147]/20 hover:bg-[#0B2147]/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="my-7 rounded-2xl border border-[#0B2147]/10 bg-[#F5FAFF] p-5">
              <div className="flex items-center justify-between text-[12px] font-medium text-[#0B2147]/60">
                <span className="font-mono">{currentStage.codeOrMetricLabel}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5C5C] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  In build
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {currentStage.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2147]/12 bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#0B2147]"
                  >
                    <CheckCircle2 size={14} className="text-[#102D55]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <h4 className="text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0B2147]">
              {currentStage.headline}
            </h4>
            <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#0B2147]/72">
              {currentStage.subline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
