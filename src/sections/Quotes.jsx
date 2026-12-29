import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { QUOTES } from "../data/quotes";
import { byId } from "../data/imageManifest";

const BG_IDS = ["im150", "im074", "im082", "im078", "im012", "im045", "im160", "im079"];

const WASH = {
  friends: "linear-gradient(180deg, rgba(91,58,142,0.9), rgba(40,22,64,0.94))",
  himym: "linear-gradient(180deg, rgba(124,29,46,0.88), rgba(76,16,24,0.92))",
};

export default function Quotes() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 821px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray(".quotes__item", rootRef.current);
        const bgs = gsap.utils.toArray(".quotes__bg img", rootRef.current);
        gsap.set(items, { autoAlpha: 0 });
        gsap.set(items[0], { autoAlpha: 1 });
        gsap.set(bgs, { opacity: 0, scale: 1.12 });
        gsap.set(bgs[0], { opacity: 0.34 });
        gsap.set(".quotes__wash", { background: WASH[QUOTES[0].show] });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * items.length * 1.05}`,
            pin: ".quotes__stage",
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const hud = rootRef.current.querySelector(".quotes__idx");
              if (hud) {
                hud.textContent = String(
                  Math.min(items.length, Math.ceil(self.progress * items.length) || 1)
                ).padStart(2, "0");
              }
            },
          },
        });

        items.forEach((item, i) => {
          const words = item.querySelectorAll(".quotes__word > i");
          const foot = item.querySelectorAll(".quotes__foot > *");
          const label = `q${i}`;
          tl.addLabel(label);

          if (i > 0) {
            tl.to(
              items[i - 1],
              { autoAlpha: 0, yPercent: -8, duration: 0.35, ease: "power2.in" },
              `${label}-=0.1`
            );
            tl.to(
              bgs[i - 1],
              { opacity: 0, duration: 0.55, ease: "power1.inOut" },
              `${label}-=0.3`
            );
            tl.fromTo(
              bgs[i],
              { opacity: 0, scale: 1.12 },
              { opacity: 0.34, scale: 1, duration: 0.7, ease: "power1.out" },
              `${label}-=0.25`
            );
            tl.fromTo(
              ".quotes__wash",
              { background: WASH[QUOTES[i - 1].show] },
              {
                background: WASH[QUOTES[i].show],
                duration: 0.55,
                ease: "power1.inOut",
                immediateRender: false,
              },
              `${label}-=0.3`
            );
          }

          tl.fromTo(
            item,
            { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 8 },
            { autoAlpha: 1, yPercent: 0, duration: 0.35 },
            i === 0 ? 0 : label
          );
          tl.fromTo(
            words,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.55,
              stagger: 0.045,
              ease: "power4.out",
            },
            i === 0 ? 0.05 : `${label}+=0.05`
          );
          tl.fromTo(
            foot,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 },
            i === 0 ? 0.3 : `${label}+=0.3`
          );
          tl.to({}, { duration: 0.75 });
        });

        return () => tl.scrollTrigger?.kill();
      });

      mm.add("(max-width: 820px), (prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray(".quotes__item", rootRef.current).forEach((item) => {
          gsap.fromTo(
            item.querySelectorAll(".quotes__word > i"),
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.7,
              stagger: 0.04,
              ease: "power4.out",
              scrollTrigger: { trigger: item, start: "top 80%" },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section className="quotes section" id="quotes" ref={rootRef} aria-label="Quotes and dialogue">
      <div className="quotes__stage">
        <div className="quotes__bg" aria-hidden="true">
          {BG_IDS.map((id) => (
            <img key={id} src={byId(id)?.src} alt="" loading="lazy" decoding="async" />
          ))}
          <div className="quotes__wash" />
        </div>

        <header className="quotes__head">
          <h2 className="eyebrow">Section 06 — Quotes &amp; one-liners</h2>
          <span className="mono quotes__idx">01</span>
        </header>

        <div className="quotes__list">
          {QUOTES.map((q) => (
            <blockquote
              className={`quotes__item quotes__item--${q.show}`}
              key={q.text}
            >
              <p className="quotes__text display">
                <span className="quote-mark">“</span>
                {q.text.split(" ").map((w, i) => (
                  <Fragment key={`${w}-${i}`}>
                    <span className="quotes__word">
                      <i>{w}</i>
                    </span>{" "}
                  </Fragment>
                ))}
              </p>
              <footer className="quotes__foot">
                {q.who && <cite className="mono">— {q.who}</cite>}
                <span className={`mono quotes__show quotes__show--${q.show}`}>
                  {q.tag}
                </span>
                <span className="hand-note">{q.note}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="mono quotes__progress">
          two shows, one friendship · {QUOTES.length} of them
        </p>
      </div>
    </section>
  );
}
