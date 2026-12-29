import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { CREW } from "../data/crew";
import { byId } from "../data/imageManifest";
import { useLightbox } from "../components/Lightbox";
import { ArrowDoodle, StarDoodle } from "../components/Decor";

export default function Crew() {
  const rootRef = useRef(null);
  const lightbox = useLightbox();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".crew__member").forEach((member, i) => {
          const shot = member.querySelector(".crew__main");
          const texts = member.querySelectorAll(".crew__info > *");
          const polas = member.querySelectorAll(".crew__pola");

          gsap.fromTo(
            texts,
            { y: 44, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: member, start: "top 72%" },
            }
          );
          gsap.fromTo(
            shot,
            { clipPath: "inset(14% 10% 14% 10%)", scale: 0.92 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 1.15,
              ease: "power4.out",
              scrollTrigger: { trigger: member, start: "top 74%" },
            }
          );
          gsap.fromTo(
            polas,
            { y: 70, opacity: 0, rotate: (j) => (j % 2 ? 10 : -12) },
            {
              y: 0,
              opacity: 1,
              rotate: (j) => (j % 2 ? 4 : -6),
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: member, start: "top 70%" },
            }
          );

          // subtle parallax on the big portrait
          gsap.to(shot.querySelector("img"), {
            yPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: member,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        gsap.fromTo(
          ".crew__head > *",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            scrollTrigger: { trigger: ".crew__head", start: "top 78%" },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const openMember = (member) => {
    const srcs = member.photos.map((id) => byId(id)?.src).filter(Boolean);
    lightbox.open(srcs, 0);
  };

  return (
    <section className="crew section" id="crew" ref={rootRef} aria-label="The crew">
      <header className="crew__head">
        <p className="eyebrow">Section 03 — The characters</p>
        <h2 className="display display-lg">
          The <em>Crew</em>
        </h2>
        <p className="lede lede--light">
          Five friends — Saurabh, Meet, Aayush, Balue &amp; Mitraj — one weekend, zero adult
          supervision, the people who make ordinary days extraordinary. Cast entirely from the photo
          evidence; click any portrait to open the full reel.
        </p>
        <StarDoodle className="crew__star" />
      </header>

      <div className="crew__list">
        {CREW.map((member, i) => {
          const main = byId(member.photos[0]);
          const polas = member.photos.slice(1, 3);
          return (
            <article className={`crew__member crew__member--${i % 2 ? "b" : "a"}`} key={member.key}>
              <div className="crew__info">
                <span className="crew__no display">{String(i + 1).padStart(2, "0")}</span>
                <p className="mono crew__arch">{member.archetype}</p>
                <h3 className="display display-md crew__role">{member.role}</h3>
                <p className="crew__line">{member.line}</p>
                <p className="hand-note crew__note">{member.note}</p>
                <p className="crew__quote">
                  <span className="quote-mark">“</span>
                  {member.quote}
                </p>
                <button
                  className="crew__cta mono"
                  onClick={() => openMember(member)}
                  data-cursor-label="open"
                >
                  Open the reel →
                </button>
              </div>

              <div className="crew__gallery">
                <button
                  className="crew__main"
                  onClick={() => openMember(member)}
                  data-cursor-label="view"
                  aria-label={`Open photos for ${member.role}`}
                  style={{ "--accent": member.accent }}
                >
                  <img
                    src={main?.src}
                    alt={`${member.role} — frame ${main?.id}`}
                    loading="lazy"
                    decoding="async"
                    width={main?.w}
                    height={main?.h}
                  />
                  <span className="crew__main-tag mono">{main?.id}</span>
                </button>

                {polas.map((id, j) => {
                  const p = byId(id);
                  return (
                    <button
                      className={`crew__pola polaroid crew__pola--${j + 1}`}
                      key={id}
                      onClick={() => openMember(member)}
                      data-cursor="hover"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img src={p?.src} alt="" loading="lazy" decoding="async" />
                      <span className="polaroid__cap">{j === 0 ? "b-roll" : "outtake"}</span>
                    </button>
                  );
                })}
                <ArrowDoodle className="crew__arrow" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
