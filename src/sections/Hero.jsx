import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { Scribble, StarDoodle } from "../components/Decor";
import Magnetic from "../components/Magnetic";

const HERO_IMG = "/images/img-034.jpg";

export default function Hero({ ready }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      if (reduce) {
        gsap.set([".hero__pre", ".hero__sub", ".hero__meta > *", ".hero__cue", ".hero__line-in"], {
          opacity: 1,
          yPercent: 0,
          clipPath: "none",
        });
      } else {
        tl.fromTo(
          ".hero__media img",
          { scale: 1.28, yPercent: 6 },
          { scale: 1.06, yPercent: 0, duration: 2.4, ease: "power3.out" },
          0
        )
          .fromTo(".hero__veil", { opacity: 1 }, { opacity: 0.5, duration: 1.8 }, 0.2)
          .fromTo(
            ".hero__pre",
            { clipPath: "inset(0 100% 0 0)", opacity: 1 },
            { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.inOut" },
            0.35
          )
          .fromTo(
            ".hero__line-in",
            { yPercent: 145 },
            { yPercent: 0, duration: 1.3, stagger: 0.14, ease: "power4.out" },
            0.7
          )
          .fromTo(
            ".hero__scribble path",
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 1.1, ease: "power2.inOut" },
            1.75
          )
          .fromTo(
            ".hero__sub",
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9 },
            1.5
          )
          .fromTo(
            ".hero__meta > *",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
            1.7
          )
          .fromTo(".hero__cue", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 2.1)
          .fromTo(
            ".hero__star",
            { scale: 0, rotate: -60, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: "back.out(2.5)" },
            2.0
          );
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      scrollTl
        .to(".hero__media img", { scale: 1.16, yPercent: -6, ease: "none" }, 0)
        .to(".hero__content", { yPercent: -26, opacity: 0.1, ease: "none" }, 0)
        .to(".hero__cue", { opacity: 0, ease: "none" }, 0);
    },
    { scope: rootRef, dependencies: [ready] }
  );

  return (
    <section className="hero section" id="intro" ref={rootRef} aria-label="Cinematic intro">
      <div className="hero__media">
        <img
          src={HERO_IMG}
          alt="Night street, the trip begins"
          width="1600"
          height="900"
          fetchpriority="high"
        />
      </div>
      <div className="hero__veil" />

      <div className="hero__content">
        <p className="hero__pre mono">Some stories never really end.</p>
        <h1 className="hero__title display display-xl">
          <span className="hero__line">
            <span className="hero__line-in">How I Met</span>
          </span>
          <span className="hero__line">
            <span className="hero__line-in">
              Your{" "}
              <span className="scribble hero__scribble">
                Mother
                <Scribble variant="circle" color="var(--mustard)" />
              </span>
            </span>
          </span>
        </h1>
        <p className="hero__sub">
          A scrapbook of legendary nights, city light and the people who made them matter —
          <em> Bombay, December 2026.</em>
        </p>
      </div>

      <div className="hero__meta">
        <span className="mono hero__meta-item">S01 · E01 — The Intro</span>
        <span className="mono hero__meta-item hero__meta-item--right">196 frames · 5 friends</span>
        <span className="mono hero__meta-item hero__meta-item--idx">01 / 08</span>
      </div>

      <a
        href="#story"
        className="hero__cue"
        data-cursor="hover"
        aria-label="Scroll to the story"
      >
        <Magnetic strength={0.2}>
          <span className="mono">Scroll</span>
          <span className="hero__cue-line" />
        </Magnetic>
      </a>

      <StarDoodle className="hero__star" />
    </section>
  );
}
