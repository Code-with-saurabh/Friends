import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { STORY_BEATS } from "../data/moments";
import { byId } from "../data/imageManifest";
import { Tape } from "../components/Decor";

const BG = ["#ece0c8", "#e5d6b8", "#1d1713", "#4c1018"];

export default function Story() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mm = gsap.matchMedia();

      /* ---------- desktop: pinned scrubbed sequence ---------- */
      mm.add(
        "(min-width: 821px) and (prefers-reduced-motion: no-preference)",
        () => {
          const beats = gsap.utils.toArray(".story__beat", rootRef.current);
          gsap.set(beats, { autoAlpha: 0 });
          gsap.set(beats[0], { autoAlpha: 1 });
          gsap.set(".story__stage", { backgroundColor: BG[0] });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: () => `+=${window.innerHeight * (beats.length + 0.6)}`,
              pin: ".story__stage",
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          beats.forEach((beat, i) => {
            const texts = beat.querySelectorAll(".story__line > *");
            const imgs = beat.querySelectorAll(".story__shot");
            const label = `b${i}`;

            tl.addLabel(label);

            if (i > 0) {
              tl.to(
                beats[i - 1],
                { autoAlpha: 0, yPercent: -6, duration: 0.35, ease: "power2.in" },
                `${label}-=0.15`
              );
              tl.to(
                ".story__stage",
                { backgroundColor: BG[i], duration: 0.5, ease: "power1.inOut" },
                `${label}-=0.25`
              );
            }

            tl.fromTo(
              beat,
              { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 8 },
              { autoAlpha: 1, yPercent: 0, duration: 0.4, ease: "power2.out" },
              i === 0 ? 0 : label
            );
            tl.fromTo(
              texts,
              { y: 46, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" },
              i === 0 ? 0.05 : `${label}+=0.05`
            );
            tl.fromTo(
              imgs,
              { clipPath: "inset(0 100% 0 0)", scale: 0.78, yPercent: 8 },
              {
                clipPath: "inset(0 0% 0 0)",
                scale: 1,
                yPercent: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: "power4.out",
              },
              i === 0 ? 0.05 : `${label}+=0.05`
            );
            tl.to({}, { duration: 0.55 }); // hold
          });

          tl.to(".story__stage", { backgroundColor: BG[3], duration: 0.4 }, ">-0.2");

          return () => tl.scrollTrigger?.kill();
        }
      );

      /* ---------- mobile / reduced: gentle in-flow reveals ---------- */
      mm.add(
        "(max-width: 820px), (prefers-reduced-motion: reduce)",
        () => {
          gsap.set(".story__stage", { clearProps: "backgroundColor" });
          const beats = gsap.utils.toArray(".story__beat", rootRef.current);
          beats.forEach((beat) => {
            gsap.fromTo(
              beat.querySelectorAll(".story__line > *"),
              { y: 34, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: reduce ? 0.01 : 0.8,
                stagger: 0.08,
                scrollTrigger: { trigger: beat, start: "top 78%" },
              }
            );
            gsap.fromTo(
              beat.querySelectorAll(".story__shot"),
              { clipPath: "inset(0 100% 0 0)", scale: 0.9 },
              {
                clipPath: "inset(0 0% 0 0)",
                scale: 1,
                duration: reduce ? 0.01 : 1,
                stagger: 0.1,
                ease: "power4.out",
                scrollTrigger: { trigger: beat, start: "top 75%" },
              }
            );
          });
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section className="story section" id="story" ref={rootRef} aria-label="The story begins">
      <div className="story__stage">
        <div className="story__rail mono" aria-hidden="true">
          <span>The story begins</span>
          <i />
          <span>Dec 27 — 28</span>
        </div>

        {STORY_BEATS.map((beat, i) => (
          <article className={`story__beat story__beat--${i + 1}`} key={beat.no}>
            <div className="story__line">
              <span className="story__no display">{beat.no}</span>
              <p className="eyebrow story__kicker">{beat.kicker}</p>
              <h2 className="display display-lg story__title">{beat.title}</h2>
              <p className="lede story__body">{beat.body}</p>
              <span className="hand-note story__hand">
                {i === 0 && "all of it started here →"}
                {i === 1 && "we took 400 photos of the same arch"}
                {i === 2 && "…and yet"}
                {i === 3 && "exhibit A, B, C"}
              </span>
            </div>

            <div className="story__media">
              {beat.photos.map((id, j) => (
                <figure className={`story__shot story__shot--${j + 1}`} key={id}>
                  <img
                    src={byId(id)?.src}
                    alt=""
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  {j === 1 && <Tape style={{ top: "-12px", left: "18%", transform: "rotate(-6deg)" }} />}
                  <figcaption className="mono">
                    {id.toUpperCase()} · frame {String(j + 1).padStart(2, "0")}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
