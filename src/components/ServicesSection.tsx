import { ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "../data/siteContent";

interface ServicesSectionProps {
  onSelectService: (topicSlug: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="section-sheet z-[10] bg-[#EFF5FA] px-[6vw] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-14 lg:grid-cols-[0.88fr_1.32fr] lg:gap-[6vw]">
        {/* Left sticky studio summary */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <span className="font-dot mb-5 block text-[12px] font-extrabold tracking-[0.22em] text-[#1E82E0]">
            {SITE_CONTENT.servicesSection.eyebrow}
          </span>
          <h2 className="text-[clamp(2.35rem,4.3vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#0B2147]">
            {SITE_CONTENT.servicesSection.heading}
          </h2>
          <p className="mt-6 max-w-[390px] text-[15px] leading-[1.6] tracking-[0.02em] text-[#0B2147]/72">
            {SITE_CONTENT.servicesSection.description}
          </p>

          <button
            type="button"
            onClick={() => onSelectService("general")}
            className="group mt-8 inline-flex h-[46px] cursor-pointer items-center gap-3.5 rounded-full bg-[#0B2147] pl-5 pr-1.5 text-[12.5px] font-semibold tracking-[0.06em] text-white transition-all duration-200 hover:bg-[#143366]"
          >
            <span>{SITE_CONTENT.servicesSection.ctaLabel}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5C5C] text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight size={15} strokeWidth={2.2} />
            </span>
          </button>
        </div>

        {/* Right numbered interactive list */}
        <div className="border-b border-[#0B2147]/12">
          {SITE_CONTENT.services.map((service) => (
            <div
              key={service.id}
              className="group grid grid-cols-[44px_1fr_auto] items-start gap-4 border-t border-[#0B2147]/12 py-8 transition-colors duration-200 sm:gap-7 sm:py-9"
            >
              <span className="font-dot pt-1.5 text-[15px] font-extrabold tracking-[0.12em] text-[#94A3B8] transition-colors group-hover:text-[#1E82E0]">
                {service.number}
              </span>

              <div>
                <h3 className="text-[clamp(1.35rem,2.2vw,1.75rem)] font-normal leading-[1.2] tracking-[-0.025em] text-[#0B2147]">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-[490px] text-[14.5px] leading-[1.55] tracking-[0.02em] text-[#0B2147]/72">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#0B2147]/14 bg-white/60 px-3 py-1 text-[11.5px] font-medium tracking-[0.03em] text-[#0B2147]/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(service.topicSlug)}
                aria-label={`Inquire about ${service.title}`}
                className="mt-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B2147]/14 bg-white/70 text-[#0B2147] transition-all duration-200 group-hover:border-[#FF5C5C] group-hover:bg-[#FF5C5C] group-hover:text-white group-hover:translate-x-0.5"
              >
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
