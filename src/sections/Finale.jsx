import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../animations/gsapConfig";
import { byId } from "../data/imageManifest";
import { Scribble } from "../components/Decor";
import Magnetic from "../components/Magnetic";
import { getLenis } from "../animations/scrollEngine";

const FINALE_IMG = "im087";

export default function Finale() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".finale__msg", {
          type: "words",
          wordsClass: "finale__word",
          mask: "words",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 65%",
            end: "top 20%",
            scrub: 0.8,
          },
        });
        tl.fromTo(
          split.words,
          { yPercent: 112 },
          { yPercent: 0, stagger: 0.06, ease: "none" },
          0
        ).fromTo(
          ".finale__sign > *",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, stagger: 0.12, ease: "none" },
          0.55
        );

        gsap.to(".finale__media img", {
          scale: 1.14,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });

        gsap.fromTo(
          ".finale__scribble path",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.4,
            ease: "power2.inOut",
            scrollTrigger: { trigger: ".finale__sign", start: "top 80%" },
          }
        );

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".finale__word, .finale__sign > *", { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const toTop = () => {
    const el = document.getElementById("intro");
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { duration: 2 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  const meta = byId(FINALE_IMG);

  return (
    <section className="finale section" id="finale" ref={rootRef} aria-label="The final chapter">
      <div className="finale__media">
        <img
          src={meta?.src}
          alt="Dusk over the skyline"
          loading="lazy"
          decoding="async"
          width={meta?.w}
          height={meta?.h}
        />
        <div className="finale__veil" />
      </div>

      <div className="finale__content">
        <h2 className="eyebrow finale__eyebrow">Section 08 — The final chapter</h2>
        <p className="finale__msg display">
          Because in the end, it’s the little moments that become the stories we remember.
        </p>

        <div className="finale__sign">
          <p className="hand finale__hand">
            see you for the next one —
            <span className="scribble finale__scribble">
              legend—wait for it—dary
              <Scribble variant="underline" color="var(--mustard)" />
            </span>
          </p>
          <span className="stamp finale__stamp">Friends · Bombay 2026</span>
          <p className="mono finale__credits">196 frames · 5 friends · 1 weekend · 0 regrets</p>
          <Magnetic strength={0.35}>
            <button className="finale__top mono" onClick={toTop} data-cursor="hover">
              ↑ Back to the beginning
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
