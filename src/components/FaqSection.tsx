import { ArrowRight, Plus } from "lucide-react";
import { useState } from "react";
import { SITE_CONTENT } from "../data/siteContent";

interface FaqSectionProps {
  onOpenContact: (topic?: string) => void;
}

export function FaqSection({ onOpenContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SITE_CONTENT.faqs[0]?.id ?? null);

  return (
    <section id="faq" className="relative z-[12] bg-[#DCEDD8] px-[6vw] pb-32 pt-20 lg:pb-40 lg:pt-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-12 lg:grid-cols-[0.82fr_1.28fr] lg:gap-[6vw]">
        <div className="lg:sticky lg:top-32">
          <span className="font-dot mb-5 block text-[12px] font-extrabold tracking-[0.22em] text-[#1E82E0]">
            {SITE_CONTENT.faqSection.eyebrow}
          </span>
          <h2 className="whitespace-pre-line text-[clamp(2.35rem,4.3vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#0B2147]">
            {SITE_CONTENT.faqSection.heading}
          </h2>
          <p className="mt-5 max-w-[350px] text-[15px] leading-[1.6] text-[#0B2147]/72">
            {SITE_CONTENT.faqSection.subheading}
          </p>

          <button
            type="button"
            onClick={() => onOpenContact("faq-question")}
            className="group mt-8 inline-flex h-[46px] cursor-pointer items-center gap-3.5 rounded-full bg-[#0B2147] pl-5 pr-1.5 text-[12.5px] font-semibold tracking-[0.06em] text-white transition-all duration-200 hover:bg-[#143366]"
          >
            <span>{SITE_CONTENT.faqSection.ctaLabel}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5C5C] text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight size={15} strokeWidth={2.2} />
            </span>
          </button>
        </div>

        {/* Crisp white rounded accordion card */}
        <div className="overflow-hidden rounded-[28px] border border-[#0B2147]/8 bg-white shadow-[0_20px_60px_rgba(11,33,71,0.05)]">
          {SITE_CONTENT.faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={idx !== 0 ? "border-t border-[#0B2147]/10" : undefined}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 px-7 py-6 text-left transition-colors sm:px-9"
                >
                  <span
                    className={`text-[15.5px] font-medium tracking-[0.01em] transition-colors ${
                      isOpen ? "text-[#1E82E0]" : "text-[#0B2147] group-hover:text-[#1E82E0]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0B2147]/15 text-[#0B2147] transition-transform duration-200 ${
                      isOpen ? "rotate-45 border-[#1E82E0]/40 text-[#1E82E0]" : ""
                    }`}
                  >
                    <Plus size={15} />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-7 pb-6 pr-12 text-[14.5px] leading-[1.65] text-[#0B2147]/72 sm:px-9">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
