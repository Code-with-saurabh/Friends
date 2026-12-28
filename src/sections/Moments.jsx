import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { MOMENTS } from "../data/moments";
import { byId } from "../data/imageManifest";
import { useLightbox } from "../components/Lightbox";
import { ArrowDoodle, StarDoodle } from "../components/Decor";

export default function Moments() {
  const rootRef = useRef(null);
  const lightbox = useLightbox();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(rootRef);

        // feature block: mask reveal + scale
        gsap.fromTo(
          q(".moments__feature-img"),
          { clipPath: "inset(0 0 100% 0)", scale: 1.14 },
          {
            clipPath: "inset(0 0 0% 0)",
            scale: 1,
            duration: 1.3,
            ease: "power4.out",
            scrollTrigger: { trigger: q(".moments__feature")[0], start: "top 72%" },
          }
        );
        gsap.fromTo(
          q(".moments__feature-copy > *"),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.09,
            duration: 1,
            scrollTrigger: { trigger: q(".moments__feature")[0], start: "top 68%" },
          }
        );

        // floating cards drift at different speeds
        q(".moments__float").forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 90 + i * 20, opacity: 0, rotate: i % 2 ? 5 : -5 },
            {
              y: 0,
              opacity: 1,
              rotate: i % 2 ? 1.8 : -2.2,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%" },
            }
          );
          gsap.to(el, {
            yPercent: i % 2 ? -12 : -22,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // tilt card straightens as it enters
        gsap.fromTo(
          q(".moments__tilt"),
          { rotate: 9, scale: 0.9, opacity: 0 },
          {
            rotate: 1.5,
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: { trigger: q(".moments__tilt")[0], start: "top 80%" },
          }
        );

        // wide shot: horizontal wipe + caption slide
        gsap.fromTo(
          q(".moments__wide-img"),
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power4.inOut",
            scrollTrigger: { trigger: q(".moments__wide")[0], start: "top 74%" },
          }
        );
        gsap.fromTo(
          q(".moments__wide-copy"),
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: q(".moments__wide")[0], start: "top 70%" },
          }
        );

        // stamp lands with a bounce
        gsap.fromTo(
          q(".moments__stamp"),
          { scale: 2.2, opacity: 0, rotate: -24 },
          {
            scale: 1,
            opacity: 1,
            rotate: -11,
            duration: 0.7,
            ease: "back.out(2.2)",
            scrollTrigger: { trigger: q(".moments__feature")[0], start: "top 55%" },
          }
        );

        gsap.fromTo(
          q(".moments__head > *"),
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 1,
            scrollTrigger: { trigger: q(".moments__head")[0], start: "top 80%" },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const feature = MOMENTS[0];
  const floats = MOMENTS.filter((m) => m.kind === "float");
  const tilt = MOMENTS.find((m) => m.kind === "tilt");
  const wide = MOMENTS.find((m) => m.kind === "wide");

  const openAt = (list, i) =>
    lightbox.open(
      list.map((m) => byId(m.photo)?.src).filter(Boolean),
      i
    );

  return (
    <section className="moments section" id="moments" ref={rootRef} aria-label="Legendary moments">
      <header className="moments__head section-pad">
        <p className="eyebrow">Section 05 — The legendary moments</p>
        <h2 className="display display-lg">
          Legen—wait for it—<em>dary</em>
        </h2>
        <p className="lede">
          Not a grid. A wall of evidence: full-bleed frames, floating outtakes and the occasional
          rotating disaster.
        </p>
        <StarDoodle className="moments__star" />
      </header>

      <article className="moments__feature">
        <button
          className="moments__feature-btn"
          onClick={() => openAt([feature], 0)}
          data-cursor-label="view"
          aria-label={feature.title}
        >
          <img
            className="moments__feature-img"
            src={byId(feature.photo)?.src}
            alt={feature.title}
            loading="lazy"
            decoding="async"
          />
        </button>
        <div className="moments__feature-copy">
          <span className="stamp moments__stamp">Legendary</span>
          <h3 className="display display-md">{feature.title}</h3>
          <p className="lede">{feature.body}</p>
          <p className="caption">{feature.meta}</p>
        </div>
        <ArrowDoodle className="moments__arrow" />
      </article>

      <div className="moments__mid">
        {floats.map((m) => (
          <figure className="moments__float" key={m.id}>
            <button
              onClick={() => openAt(floats, floats.indexOf(m))}
              data-cursor-label="view"
              aria-label={m.title}
            >
              <img
                src={byId(m.photo)?.src}
                alt={m.title}
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption>
              <strong className="serif">{m.title}</strong>
              <span className="lede moments__float-body">{m.body}</span>
              <span className="caption">{m.meta}</span>
            </figcaption>
          </figure>
        ))}

        {tilt && (
          <figure className="moments__tilt">
            <button
              onClick={() => openAt([tilt], 0)}
              data-cursor-label="view"
              aria-label={tilt.title}
            >
              <img
                src={byId(tilt.photo)?.src}
                alt={tilt.title}
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption className="hand-note">{tilt.title} — no context needed</figcaption>
          </figure>
        )}
      </div>

      {wide && (
        <article className="moments__wide">
          <button
            className="moments__wide-btn"
            onClick={() => openAt([wide], 0)}
            data-cursor-label="view"
            aria-label={wide.title}
          >
            <img
              className="moments__wide-img"
              src={byId(wide.photo)?.src}
              alt={wide.title}
              loading="lazy"
              decoding="async"
            />
          </button>
          <div className="moments__wide-copy">
            <h3 className="display display-md">{wide.title}</h3>
            <p className="lede">{wide.body}</p>
            <p className="caption">{wide.meta}</p>
          </div>
        </article>
      )}
    </section>
  );
}
