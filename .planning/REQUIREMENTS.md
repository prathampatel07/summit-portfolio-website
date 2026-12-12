# Summit — Requirements (GSD)

## Visual & Design Tokens (`DESIGN.md.md` + Reference Videos)
- [x] Primary Sky Blue `#1E82E0`, Primary Dark `#0B2147`, Electric Lime `#D6F94F`, White `#FFFFFF`, Neutral `#F5FAFF`
- [x] Section transitions: Rounded-top sheets (`border-radius: 32px 32px 0 0`) gliding over the previous section
- [x] Typography: `Poppins` (headings/body/nav/buttons), `Doto` (pixel prefix `SUM`, `01-04` indices, eyebrows, scroll hint), `DM Serif Display` (`mit`, tagline)
- [x] Palette discipline: Ice-blue `#EFF5FA` Services -> Deep forest green `#164D22` Products -> Ice-to-sage gradient Team (`#EFF5FA` -> `#DCEDD8`) with warm subtle glow -> Sage `#DCECD8` FAQ -> Painterly sky-cloud wash Footer

## Hero & Motion Mechanics (`reference-vid1..2` + `understand_image1..2`)
- [x] `scroll = 0`: Transparent header with NO left logo; white nav links + translucent `Contact us` pill; bottom `SCROLL TO CLIMB THE SUMMIT` microcopy + vertical hairline
- [x] Cursor parallax: Smooth spring/lerp multi-layer displacement across Sky/Back Clouds, Main Snow Peak, Mid Swirling Clouds, Foreground Ridge + Rope + Climber
- [x] Live volumetric clouds: Real-time WebGL FBM procedural shader clouds + layered mist wrapping behind AND in front of the snow-capped mountain peak (`mountain_upscaled1.png`)
- [x] Scroll-pinned climb:
  - `progress = 0.00`: Climber is hidden below the screen; taut climbing rope leads along the snow ridge up to the peak apex
  - `progress = 0.05..0.55`: Climber enters from the base and climbs smoothly halfway up the mountain rope while `SUMmit` rises from behind the ridge/clouds
  - `progress = 0.55..1.00`: Climber attains the mountain peak apex and plants the lime summit flag; `SUMmit` and alpine halo stand cleanly above the peak
- [x] Frosted sticky navbar reveal once scrolled past hero (left `SUMmit` peak logo + dark links + solid `#0B2147` `Contact us` pill)

## Quality & Verification
- [x] Reduced motion (`prefers-reduced-motion`) respected
- [x] Responsive across desktop (`1440x900`), tablet, and mobile (`390x844`)
- [x] TypeScript strict check + production Vite build + live browser visual verification across all scroll stages
