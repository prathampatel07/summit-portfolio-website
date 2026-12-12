import { ArrowRight, CheckCircle2, Mail, MapPin, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { SITE_CONTENT } from "../data/siteContent";

interface ContactModalProps {
  open: boolean;
  initialTopic: string;
  onClose: () => void;
}

const TOPICS = [
  { slug: "software-web", label: "Software & Web" },
  { slug: "ai-automation", label: "AI & Automation" },
  { slug: "custom-enterprise", label: "Enterprise Systems" },
  { slug: "ui-ux-design", label: "UI/UX Design" },
  { slug: "product-early-access", label: "Product Early Access" },
  { slug: "general", label: "General Inquiry" },
];

export function ContactModal({ open, initialTopic, onClose }: ContactModalProps) {
  const [topic, setTopic] = useState(initialTopic || "general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(initialTopic || "general");
    setSubmitted(false);
  }, [initialTopic, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedTopicLabel = TOPICS.find((t) => t.slug === topic)?.label ?? "General Inquiry";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONTENT.brand.email}?subject=${encodeURIComponent(
    `[Summit Inquiry] ${selectedTopicLabel} — ${name || "New Project"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${selectedTopicLabel}\n\n${message}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B2147]/55 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-[28px] bg-white p-7 text-[#0B2147] shadow-[0_28px_80px_rgba(11,33,71,0.3)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-6 top-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0B2147]/12 text-[#0B2147] transition-colors hover:bg-[#F5FAFF]"
        >
          <X size={17} />
        </button>

        <span className="font-dot text-[11.5px] font-extrabold tracking-[0.22em] text-[#1E82E0]">
          REACH SUMMIT
        </span>
        <h2
          id="contact-modal-title"
          className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-normal leading-[1.1] tracking-[-0.035em]"
        >
          Start a conversation.
        </h2>
        <p className="mt-2 text-[14px] text-[#0B2147]/70">
          Tell us what you are building and our team in Vadodara will reply directly.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-[#102D55]/20 bg-[#E6F1FA]/60 p-6">
            <div className="flex items-center gap-2.5 text-[#102D55]">
              <CheckCircle2 size={20} />
              <span className="font-semibold">Message ready to send</span>
            </div>
            <p className="mt-2 text-[14px] text-[#0B2147]/80">
              Click below to open your email app addressed to{" "}
              <strong className="font-medium">{SITE_CONTENT.brand.email}</strong> with your{" "}
              <strong className="font-medium">{selectedTopicLabel}</strong> details filled in.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#FF5C5C] px-5 text-[13.5px] font-semibold text-white hover:bg-[#0B2147]"
              >
                <Mail size={15} />
                <span>Send via Email App</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-[42px] cursor-pointer items-center rounded-full border border-[#0B2147]/20 px-5 text-[13.5px] font-medium text-[#0B2147] hover:bg-[#F5FAFF]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <span className="mb-2 block text-[12px] font-semibold tracking-[0.06em] text-[#0B2147]/70">
                TOPIC
              </span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setTopic(item.slug)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                      topic === item.slug
                        ? "bg-[#0B2147] text-white"
                        : "border border-[#0B2147]/15 bg-[#F5FAFF] text-[#0B2147]/80 hover:border-[#1E82E0]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="summit-name" className="mb-1.5 block text-[12.5px] font-medium">
                  Your name
                </label>
                <input
                  id="summit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Patel"
                  className="w-full rounded-[8px] border border-[#0B2147]/15 bg-[#F5FAFF] px-4 py-3 text-[14.5px] text-[#0B2147] placeholder:text-[#0B2147]/40 focus:border-[#1E82E0] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="summit-email" className="mb-1.5 block text-[12.5px] font-medium">
                  Email address
                </label>
                <input
                  id="summit-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-[8px] border border-[#0B2147]/15 bg-[#F5FAFF] px-4 py-3 text-[14.5px] text-[#0B2147] placeholder:text-[#0B2147]/40 focus:border-[#1E82E0] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="summit-msg" className="mb-1.5 block text-[12.5px] font-medium">
                Project or question
              </label>
              <textarea
                id="summit-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you're looking to build, timeline, or goals..."
                className="w-full resize-none rounded-[8px] border border-[#0B2147]/15 bg-[#F5FAFF] px-4 py-3 text-[14.5px] text-[#0B2147] placeholder:text-[#0B2147]/40 focus:border-[#1E82E0] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-4 text-[12.5px] text-[#0B2147]/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#1E82E0]" />
                  {SITE_CONTENT.brand.location}
                </span>
              </div>

              <button
                type="submit"
                className="group inline-flex h-[44px] cursor-pointer items-center gap-3 rounded-full bg-[#FF5C5C] pl-5 pr-1.5 text-[13px] font-semibold text-white transition-all hover:bg-[#0B2147] hover:text-white"
              >
                <span>Continue to Send</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2147] text-white transition-colors group-hover:bg-[#FF5C5C] group-hover:text-white">
                  <ArrowRight size={15} />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
