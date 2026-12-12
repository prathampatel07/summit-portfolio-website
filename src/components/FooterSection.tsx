import { ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "../data/siteContent";

interface FooterSectionProps {
  onOpenContact: (topic?: string) => void;
}

export function FooterSection({ onOpenContact }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="section-sheet relative z-[13] overflow-hidden bg-[#D9CFC2] px-[6vw] pb-10 pt-20 text-[#0B2147] lg:pt-28"
    >
      {/* Tactile paper texture from endwebsite_paper.jpg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/footer-paper.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-[#0B2147]/8"
      />

      <div className="relative mx-auto max-w-[1320px]">
        {/* Centered summit_logo lockup (larger and bolder in footer) */}
        <div className="pb-16 text-center lg:pb-20">
          <img
            src="/assets/summit-logo.png"
            alt={SITE_CONTENT.brand.fullName}
            className="mx-auto h-auto w-[clamp(240px,36vw,500px)] object-contain"
          />
          <p className="font-serif-editorial mt-3.5 text-[clamp(1.15rem,2.1vw,1.65rem)] italic text-[#0B2147]/82">
            {SITE_CONTENT.brand.tagline}
          </p>
        </div>

        {/* 4-column info strip */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#0B2147]/14 pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <p className="max-w-[300px] text-[14px] leading-[1.6] text-[#0B2147]/82">
              {SITE_CONTENT.brand.studioBio}
            </p>
            <button
              type="button"
              onClick={() => onOpenContact("general")}
              className="group mt-6 inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#FF5C5C] px-5 text-[13px] font-semibold text-white transition-all hover:bg-[#0B2147]"
            >
              <span>Contact us</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div>
            <h4 className="font-dot mb-4 text-[11px] font-extrabold tracking-[0.2em] text-[#0B2147]/85">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#0B2147]/85">
              <li>
                <a href="#services" className="hover:text-[#1E82E0]">
                  Services
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#1E82E0]">
                  Products
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[#1E82E0]">
                  Team
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#1E82E0]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-dot mb-4 text-[11px] font-extrabold tracking-[0.2em] text-[#0B2147]/85">
              STUDIO
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#0B2147]/85">
              {SITE_CONTENT.services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenContact(service.topicSlug)}
                    className="cursor-pointer text-left hover:text-[#1E82E0]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-dot mb-4 text-[11px] font-extrabold tracking-[0.2em] text-[#0B2147]/85">
              CONTACT
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#0B2147]/85">
              <li>
                <a
                  href={`mailto:${SITE_CONTENT.brand.email}`}
                  className="font-medium hover:text-[#1E82E0]"
                >
                  {SITE_CONTENT.brand.email}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact("general")}
                  className="cursor-pointer hover:text-[#1E82E0]"
                >
                  Send us a message
                </button>
              </li>
              <li className="text-[#0B2147]/70">{SITE_CONTENT.brand.location}</li>
              <li>
                <a
                  href={SITE_CONTENT.footer.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1E82E0]"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B2147]/12 pt-6 text-[12.5px] text-[#0B2147]/65">
          <span>{SITE_CONTENT.footer.copyright}</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenContact("general")}
              className="cursor-pointer hover:text-[#0B2147]"
            >
              Contact
            </button>
            <a href="#faq" className="hover:text-[#0B2147]">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
