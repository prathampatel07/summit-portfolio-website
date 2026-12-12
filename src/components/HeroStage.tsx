import { useEffect, useRef } from "react";
import { SITE_CONTENT } from "../data/siteContent";
import { VolumetricCloudsCanvas } from "./VolumetricCloudsCanvas";

interface HeroStageProps {
  reducedMotion: boolean;
}

// Invisible geometric spline from lower slope up to exact snow peak apex (965, 191)
const CLIMB_PATH =
  "M 1078 1255 C 1025 1060, 912 875, 948 692 C 966 595, 998 506, 1018 412 C 1030 338, 1002 256, 965 191";

// Subtle breadcrumb progress fractions along CLIMB_PATH (light dots trailing behind the climber)
const TRAIL_STEPS = Array.from({ length: 26 }, (_, i) => (i + 1) / 28);

export function HeroStage({ reducedMotion }: HeroStageProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  // DOM refs for silky 60fps imperative transforms
  const skyPlaneRef = useRef<HTMLDivElement | null>(null);
  const markPlaneRef = useRef<HTMLDivElement | null>(null);
  const glowPlaneRef = useRef<HTMLDivElement | null>(null);
  const mountainPlaneRef = useRef<HTMLDivElement | null>(null);
  const cloudsFrontPlaneRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);

  // SVG climb refs (no rope line — only 2 intermediate points + light trailing dots behind climber)
  const guidePathRef = useRef<SVGPathElement | null>(null);
  const trailDotsGroupRef = useRef<SVGGElement | null>(null);
  const climberGroupRef = useRef<SVGGElement | null>(null);
  const flagGroupRef = useRef<SVGGElement | null>(null);
  const leftLegRef = useRef<SVGLineElement | null>(null);
  const rightLegRef = useRef<SVGLineElement | null>(null);
  const leftArmRef = useRef<SVGLineElement | null>(null);
  const rightArmRef = useRef<SVGLineElement | null>(null);

  // Initialize exact trail dot coordinates along the invisible climb spline once mounted
  useEffect(() => {
    const pathEl = guidePathRef.current;
    const trailGroup = trailDotsGroupRef.current;
    if (!pathEl || !trailGroup) return;

    const totalLen = pathEl.getTotalLength();
    const circles = trailGroup.querySelectorAll("circle");
    circles.forEach((circle, idx) => {
      const frac = TRAIL_STEPS[idx] ?? 0;
      const len = frac * totalLen;
      const pt = pathEl.getPointAtLength(len);
      circle.setAttribute("cx", pt.x.toFixed(1));
      circle.setAttribute("cy", pt.y.toFixed(1));
      circle.setAttribute("data-len", len.toFixed(1));
    });
  }, []);

  useEffect(() => {
    const updateScrollTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      targetProgressRef.current = raw;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      targetMouseRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };

    const handlePointerLeave = () => {
      targetMouseRef.current = { x: 0, y: 0 };
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    let rafId = 0;

    const tick = () => {
      const ease = reducedMotion ? 1 : 0.095;
      const mouseEase = reducedMotion ? 1 : 0.06;

      progressRef.current += (targetProgressRef.current - progressRef.current) * ease;
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * mouseEase;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * mouseEase;

      const p = progressRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Reference-vid5 camera push toward peak + hill/mountain outward lateral stretch on slight scroll
      const zoomEase = Math.min(1, Math.pow(p / 0.58, 0.86));
      const skyScale = 1.03 + zoomEase * 0.065;
      const mtnScaleX = 1.0 + zoomEase * 0.088; // stretches outward as you scroll down like reference-vid5
      const mtnScaleY = 1.0 + zoomEase * 0.042; // subtle vertical zoom toward the peak
      const mtnDropY = zoomEase * 18; // gentle downward foreground shift matching vid5 ridge expansion
      const cloudScale = 1.0 + zoomEase * 0.075;

      // 1. Multi-plane cursor parallax + reference-vid5 zoom/stretch
      if (skyPlaneRef.current) {
        skyPlaneRef.current.style.transform = `translate3d(${(-mx * 6).toFixed(2)}px, ${(-my * 4).toFixed(2)}px, 0) scale(${skyScale.toFixed(4)})`;
      }
      if (mountainPlaneRef.current) {
        mountainPlaneRef.current.style.transformOrigin = "47.1% 20%";
        mountainPlaneRef.current.style.transform = `translate(-48.5%, -34.5%) translate3d(${(-mx * 14).toFixed(2)}px, ${(mtnDropY - my * 8).toFixed(2)}px, 0) scale(${mtnScaleX.toFixed(4)}, ${mtnScaleY.toFixed(4)})`;
      }
      if (cloudsFrontPlaneRef.current) {
        cloudsFrontPlaneRef.current.style.transform = `translate3d(${(-mx * 24).toFixed(2)}px, ${(-my * 12).toFixed(2)}px, 0) scale(${cloudScale.toFixed(4)})`;
      }

      // 2. Scroll-driven SUMmit lockup rising smoothly behind peak into clear upper sky
      if (markPlaneRef.current) {
        const riseProgress = Math.min(Math.max((p - 0.08) / 0.46, 0), 1);
        const easedRise = 1 - Math.pow(1 - riseProgress, 3);
        const yOffset = (1 - easedRise) * 230;
        const markOpacity = Math.min(Math.max((p - 0.1) / 0.34, 0), 1);
        markPlaneRef.current.style.opacity = markOpacity.toFixed(3);
        markPlaneRef.current.style.transform = `translate3d(${(-mx * 9).toFixed(2)}px, ${(yOffset - my * 5).toFixed(2)}px, 0)`;
      }

      if (glowPlaneRef.current) {
        const glowOpacity = 0.04 + p * 0.24;
        glowPlaneRef.current.style.opacity = glowOpacity.toFixed(3);
      }

      if (hintRef.current) {
        const hintOpacity = Math.max(0, 1 - p * 9.5);
        hintRef.current.style.opacity = hintOpacity.toFixed(3);
      }

      // 3. Fast, responsive climb ascent (no rope):
      // Very slight scroll (p ~ 0.20) -> climber halfway up mountain.
      // Slightly more scroll (p ~ 0.56) -> climber attains mountain peak!
      const pathEl = guidePathRef.current;
      const climberEl = climberGroupRef.current;
      if (pathEl && climberEl) {
        const totalLen = pathEl.getTotalLength();
        const linearClimb = Math.min(Math.max(p / 0.58, 0), 1);
        // Gentle early-entry power curve so very slight scroll brings climber to halfway fast & smoothly
        const climbProgress = Math.pow(linearClimb, 0.78);
        const currentLen = climbProgress * totalLen;
        const pt = pathEl.getPointAtLength(currentLen);
        const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, currentLen + 4));
        const angleRad = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x);
        const rawTiltDeg = (angleRad * 180) / Math.PI + 90;
        const leanDeg =
          Math.max(-18, Math.min(18, rawTiltDeg * 0.35)) *
          (1 - Math.max(0, (climbProgress - 0.9) * 10));

        climberEl.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${leanDeg.toFixed(1)})`
        );
        climberEl.setAttribute("opacity", p < 0.012 ? "0" : "1");

        // Animated climbing stride
        const atPeak = climbProgress >= 0.95;
        const stride = atPeak ? 0 : Math.sin(climbProgress * 44);
        if (leftLegRef.current && rightLegRef.current && leftArmRef.current && rightArmRef.current) {
          leftLegRef.current.setAttribute("x2", (-8 + stride * 4).toFixed(1));
          leftLegRef.current.setAttribute("y2", (20 - Math.max(0, stride) * 5).toFixed(1));
          rightLegRef.current.setAttribute("x2", (8 - stride * 4).toFixed(1));
          rightLegRef.current.setAttribute("y2", (20 - Math.max(0, -stride) * 5).toFixed(1));

          if (atPeak) {
            leftArmRef.current.setAttribute("x2", "-11");
            leftArmRef.current.setAttribute("y2", "-14");
            rightArmRef.current.setAttribute("x2", "12");
            rightArmRef.current.setAttribute("y2", "-18");
          } else {
            leftArmRef.current.setAttribute("x2", (-9 - stride * 3).toFixed(1));
            leftArmRef.current.setAttribute("y2", (-10 - Math.max(0, -stride) * 6).toFixed(1));
            rightArmRef.current.setAttribute("x2", (9 + stride * 3).toFixed(1));
            rightArmRef.current.setAttribute("y2", (-10 - Math.max(0, stride) * 6).toFixed(1));
          }
        }

        // Light trailing dots behind the climber as they ascend (quite subtle, visible behind climber)
        if (trailDotsGroupRef.current) {
          const dots = trailDotsGroupRef.current.querySelectorAll("circle");
          dots.forEach((dot) => {
            const dotLen = parseFloat(dot.getAttribute("data-len") || "0");
            const behind = currentLen - dotLen;
            if (p < 0.02 || behind < 26) {
              dot.setAttribute("opacity", "0");
            } else {
              // Subtle light opacity fading smoothly along trail
              const fade = Math.min(1, (behind - 26) / 60);
              const distDecay = Math.max(0.18, 0.42 - (behind / totalLen) * 0.18);
              dot.setAttribute("opacity", (fade * distDecay).toFixed(3));
            }
          });
        }

        // Summit flag unfurls right as climber attains peak
        if (flagGroupRef.current) {
          const flagScale = Math.min(Math.max((climbProgress - 0.88) / 0.12, 0), 1);
          flagGroupRef.current.setAttribute("opacity", flagScale.toFixed(2));
          flagGroupRef.current.setAttribute(
            "transform",
            `translate(965, 191) scale(${(0.35 + flagScale * 0.65).toFixed(2)})`
          );
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Summit Alpine Hero"
      className="relative h-[180vh] bg-[#103769]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-gradient-to-b from-[#11427c] via-[#1E82E0] to-[#98c6f0]">
        {/* Layer 1: Sky Backdrop + Back Volumetric Clouds */}
        <div
          ref={skyPlaneRef}
          className="pointer-events-none absolute inset-[-3%] z-[1] will-change-transform"
        >
          <img
            src="/assets/sky-backdrop.webp"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            ref={glowPlaneRef}
            className="absolute inset-0 bg-[radial-gradient(ellipse_44%_30%_at_48%_25%,rgba(255,255,255,0.68),rgba(207,230,251,0.22)_48%,transparent_74%)] opacity-10"
          />
          <VolumetricCloudsCanvas
            layer="back"
            progressRef={progressRef}
            mouseRef={mouseRef}
            reducedMotion={reducedMotion}
            className="absolute inset-0"
          />
        </div>

        {/* Layer 2: Emerging Pixel-Summit-Logo rising from behind the mountain peak */}
        <div
          ref={markPlaneRef}
          className="pointer-events-none absolute inset-x-0 top-[74px] z-[2] flex flex-col items-center text-center text-white opacity-0 will-change-transform"
        >
          <h1 className="select-none">
            <span className="sr-only">{SITE_CONTENT.brand.fullName}</span>
            <img
              src="/assets/pixel-summit-logo.png"
              alt="Summit"
              className="mx-auto h-[clamp(28px,3.8vw,52px)] w-auto object-contain drop-shadow-[0_6px_30px_rgba(11,33,71,0.48)]"
            />
          </h1>
          <p className="mt-1.5 text-[clamp(0.8rem,1.05vw,0.98rem)] font-normal tracking-[0.04em] text-white/95 drop-shadow-[0_2px_12px_rgba(11,33,71,0.5)]">
            {SITE_CONTENT.brand.tagline}
          </p>
        </div>

        {/* Layer 3: Aspect-locked Snow Mountain Peak Cutout + 2 Intermediate Points + Climber */}
        <div
          ref={mountainPlaneRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[3] will-change-transform"
          style={{
            width: "max(108vw, calc(108vh * 1.750427))",
            height: "max(108vh, calc(108vw / 1.750427))",
            transform: "translate(-48.5%, -34.5%)",
          }}
        >
          <img
            src="/assets/mountain-peak-cutout.png"
            alt="Snow-capped mountain peak surrounded by drifting alpine clouds"
            className="block h-full w-full select-none object-fill"
          />

          {/* Pixel-locked SVG overlay in exact 2048x1170 image coordinates */}
          <svg
            viewBox="0 0 2048 1170"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="climberGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0B2147" floodOpacity="0.45" />
              </filter>
            </defs>

            {/* Invisible geometric climb guide path (no rope line rendered) */}
            <path ref={guidePathRef} d={CLIMB_PATH} fill="none" stroke="none" />

            {/* Light subtle dots trailing behind the climber as they ascend */}
            <g ref={trailDotsGroupRef}>
              {TRAIL_STEPS.map((_, idx) => (
                <circle
                  key={idx}
                  cx="0"
                  cy="0"
                  r="2.4"
                  fill="#FFFFFF"
                  stroke="rgba(11,33,71,0.22)"
                  strokeWidth="0.8"
                  opacity="0"
                />
              ))}
            </g>

            {/* Two clean intermediate checkpoint points along the climb + summit apex point */}
            {[
              [948, 692],
              [1018, 412],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="5.5"
                  fill="rgba(255,255,255,0.22)"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="3.6"
                  fill="#0B2147"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.5"
                />
              </g>
            ))}

            {/* Summit Flag (unfurls when climber reaches the peak apex — crisp alpine white & sky-blue theme pennant) */}
            <g ref={flagGroupRef} opacity="0" transform="translate(965, 191) scale(0.35)">
              <line x1="0" y1="0" x2="0" y2="-46" stroke="#0B2147" strokeWidth="3.4" strokeLinecap="round" />
              <line x1="0" y1="0" x2="0" y2="-46" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
              <g className="summit-flag-cloth">
                <path
                  d="M 1 -45 L 35 -37 L 1 -27 Z"
                  fill="#FFFFFF"
                  stroke="#0B2147"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M 2 -39 L 25 -37 L 2 -33 Z"
                  fill="#1E82E0"
                />
              </g>
            </g>

            {/* Stylized Alpine Mountaineer Climber */}
            <g
              ref={climberGroupRef}
              opacity="0"
              filter="url(#climberGlow)"
              transform="translate(1078, 1255)"
            >
              <circle cx="0" cy="-6" r="22" fill="rgba(255,255,255,0.16)" />
              <rect
                x="-9"
                y="-15"
                width="8"
                height="16"
                rx="3"
                fill="#1E82E0"
                stroke="#FFFFFF"
                strokeWidth="1.4"
              />
              <line
                ref={leftLegRef}
                x1="-2"
                y1="2"
                x2="-8"
                y2="20"
                stroke="#0B2147"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <line
                ref={rightLegRef}
                x1="2"
                y1="2"
                x2="8"
                y2="20"
                stroke="#0B2147"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="-14"
                x2="0"
                y2="3"
                stroke="#0B2147"
                strokeWidth="5.8"
                strokeLinecap="round"
              />
              <line
                ref={leftArmRef}
                x1="-1"
                y1="-11"
                x2="-9"
                y2="-10"
                stroke="#0B2147"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <line
                ref={rightArmRef}
                x1="1"
                y1="-11"
                x2="9"
                y2="-10"
                stroke="#0B2147"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-21" r="6.2" fill="#0B2147" stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M -6.2 -22 A 6.2 6.2 0 0 1 6.2 -22 Z" fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        {/* Layer 4: Live Volumetric Swirling Clouds (richer at mountain base, peak stays crystal clear) */}
        <div
          ref={cloudsFrontPlaneRef}
          className="pointer-events-none absolute inset-[-3%] z-[4] will-change-transform"
        >
          <VolumetricCloudsCanvas
            layer="front"
            progressRef={progressRef}
            mouseRef={mouseRef}
            reducedMotion={reducedMotion}
            className="h-full w-full"
          />
        </div>

        {/* Layer 5: Subtle bottom scrim + scroll hint (ALT element removed) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-48 bg-gradient-to-t from-[#0B2147]/64 via-[#0B2147]/28 to-transparent"
        />

        <div
          ref={hintRef}
          className="pointer-events-none absolute inset-x-0 bottom-[5.5vh] z-[6] flex flex-col items-center text-center"
        >
          <span className="font-dot text-[12px] font-extrabold tracking-[0.22em] text-white drop-shadow-[0_2px_12px_rgba(11,33,71,0.75)]">
            {SITE_CONTENT.brand.heroScrollHint}
          </span>
          <span className="scroll-hairline mt-3 block h-9 w-px bg-white/95 shadow-[0_0_8px_rgba(11,33,71,0.4)]" />
        </div>
      </div>
    </section>
  );
}
