import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SITE_CONTENT } from "../data/siteContent";

interface NavbarProps {
  isSolid: boolean;
  onOpenContact: (topic?: string) => void;
}

export function Navbar({ isSolid, onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-[#F5FAFF]/84 shadow-[0_1px_0_rgba(11,33,71,0.07)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-[5vw] py-3.5">
        {/* Brand mark stays hidden on initial hero load (scroll = 0), revealing smoothly on scroll */}
        <a
          href="#hero"
          aria-label="Summit Home"
          className={`flex items-center transition-all duration-300 ${
            isSolid
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0"
          }`}
        >
          <img
            src="/assets/summit-logo.png"
            alt={SITE_CONTENT.brand.fullName}
            className="h-[22px] w-auto object-contain sm:h-[26px]"
          />
        </a>

        {/* Desktop Links + Pill CTA */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {SITE_CONTENT.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13.6px] font-normal tracking-[0.02em] transition-colors duration-200 ${
                isSolid
                  ? "text-[#0B2147]/85 hover:text-[#1E82E0]"
                  : "text-white/92 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => onOpenContact("general")}
            className={`inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full px-[22px] text-[13.6px] font-semibold tracking-[0.02em] transition-all duration-300 ${
              isSolid
                ? "border border-[#0B2147] bg-[#0B2147] text-white shadow-[0_8px_22px_rgba(11,33,71,0.18)] hover:bg-[#133266]"
                : "border border-white/75 bg-[#1E82E0]/45 text-white shadow-[0_0_20px_rgba(255,255,255,0.16)] backdrop-blur-md hover:bg-white hover:text-[#0B2147]"
            }`}
          >
            Contact us
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => onOpenContact("general")}
            className={`inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[12.5px] font-semibold transition-all ${
              isSolid
                ? "bg-[#0B2147] text-white"
                : "border border-white/75 bg-[#1E82E0]/45 text-white backdrop-blur-md"
            }`}
          >
            Contact us
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              isSolid
                ? "border-[#0B2147]/15 bg-white/80 text-[#0B2147]"
                : "border-white/50 bg-[#0B2147]/25 text-white backdrop-blur-md"
            }`}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#0B2147]/10 bg-[#F5FAFF]/95 px-[5vw] py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {SITE_CONTENT.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#0B2147] hover:text-[#1E82E0]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
