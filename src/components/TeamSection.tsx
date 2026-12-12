import { SITE_CONTENT } from "../data/siteContent";

export function TeamSection() {
  // Subtle editorial arch stagger matching reference-vid4 (left mid, center lowest, right highest)
  const staggerOffsets = ["md:mt-6", "md:mt-14", "md:mt-0"];

  return (
    <section
      id="team"
      className="section-sheet z-[12] bg-[#E6F1FA] px-[6vw] pb-20 pt-28 text-center lg:pt-36"
    >
      {/* Subtle sunlit halo behind the crew arches matching reference-vid4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[28%] mx-auto h-[420px] max-w-[780px] rounded-full bg-[radial-gradient(circle,rgba(255,250,224,0.72)_0%,rgba(255,250,224,0)_72%)]"
      />

      <div className="relative mx-auto max-w-[1160px]">
        <div className="mb-5 inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-[2px] bg-[#FF5C5C]" />
          <span className="font-dot text-[12px] font-extrabold tracking-[0.22em] text-[#0B2147]">
            {SITE_CONTENT.teamSection.eyebrow}
          </span>
        </div>

        <h2 className="whitespace-pre-line text-[clamp(2.4rem,4.8vw,3.85rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#0B2147]">
          {SITE_CONTENT.teamSection.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-[420px] text-[15px] leading-[1.55] text-[#0B2147]/68">
          {SITE_CONTENT.teamSection.subheading}
        </p>

        {/* 3 Founding Team Arches — Pratham Patel, Yug Bhrambhatt, Aryan Sheth */}
        <div className="mt-16 flex flex-wrap items-start justify-center gap-10 sm:gap-12 lg:gap-14">
          {SITE_CONTENT.team.map((member, index) => (
            <article
              key={member.id}
              className={`group flex w-[min(265px,78vw)] flex-col items-center ${
                staggerOffsets[index] ?? ""
              }`}
            >
              <div
                className={`relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[22px] border border-[#0B2147]/10 transition-transform duration-300 group-hover:-translate-y-1.5 ${
                  member.accentVariant === "sky"
                    ? "bg-[linear-gradient(160deg,#99C9F5_0%,#1E82E0_100%)] text-white"
                    : "bg-[linear-gradient(160deg,#EEFF9E_0%,#BFD843_100%)] text-[#0B2147]"
                }`}
              >
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6">
                    <span className="font-dot text-[52px] font-extrabold tracking-[0.06em]">
                      {member.initials}
                    </span>
                    <span className="mt-2 rounded-full border border-current/25 px-3 py-0.5 text-[11px] font-medium tracking-[0.08em] opacity-80">
                      FOUNDING TEAM
                    </span>
                  </div>
                )}
              </div>

              <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[#0B2147]">
                {member.name}
              </h3>
              <p className="mt-1 max-w-[240px] text-[13.5px] font-normal leading-[1.45] text-[#0B2147]/65">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
