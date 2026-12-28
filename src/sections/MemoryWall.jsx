import { useRef } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { byId } from "../data/imageManifest";
import { WALL_NOTES } from "../data/moments";
import { Tape } from "../components/Decor";

const CHAPTERS = [
  {
    label: "Chapter I — the city",
    ids: ["im001", "im020", "im027", "im032", "im003", "im144", "im092", "im186", "im097", "im041"],
  },
  {
    label: "Chapter II — the crew",
    ids: [
      "im006", "im011", "im014", "im052", "im059", "im064", "im071", "im082", "im094",
      "im099", "im116", "im131", "im149", "im163", "im194",
    ],
  },
  {
    label: "Chapter III — the nights",
    ids: ["im045", "im050", "im074", "im078", "im108", "im125", "im160", "im167", "im182", "im037", "im069", "im196"],
  },
];

const TIMES = ["9:12 PM", "10:47 PM", "11:03 PM", "7:41 AM", "12:26 AM", "6:18 PM", "2:14 AM", "4:52 PM"];

function timeFor(id) {
  const n = id.charCodeAt(3) + id.charCodeAt(4) * 7 + id.charCodeAt(5);
  return TIMES[n % TIMES.length];
}

export default function MemoryWall() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = rootRef.current.querySelector(".wall__track");
        const stage = rootRef.current.querySelector(".wall__stage");

        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 24),
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth + window.innerHeight * 0.6}`,
            pin: stage,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const bar = rootRef.current.querySelector(".wall__bar span");
              if (bar) bar.style.transform = `scaleX(${self.progress})`;
              const idx = rootRef.current.querySelector(".wall__idx");
              if (idx) {
                idx.textContent = String(
                  Math.min(37, Math.max(1, Math.round(self.progress * 37) || 1))
                ).padStart(2, "0");
              }
            },
          },
        });

        // per-frame parallax inside the moving wall (containerAnimation)
        gsap.utils.toArray(".wall__item img").forEach((img, i) => {
          gsap.fromTo(
            img,
            { xPercent: i % 2 ? 4 : -4, scale: 1.08 },
            {
              xPercent: i % 2 ? -4 : 4,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".wall__item"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        return () => tween.scrollTrigger?.kill();
      });

      // static fallback
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".wall__track", { x: 0 });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  let globalIdx = 0;

  return (
    <section className="wall section" id="wall" ref={rootRef} aria-label="The memory wall">
      <div className="wall__stage">
        <header className="wall__head">
          <div>
            <p className="eyebrow">Section 04 — The memory wall</p>
            <h2 className="display display-lg">
              Walk the <em>wall</em>
            </h2>
          </div>
          <div className="wall__hud">
            <span className="mono wall__idx">01</span>
            <span className="mono wall__of">/ 37 frames this way →</span>
            <div className="wall__bar">
              <span />
            </div>
          </div>
        </header>

        <div className="wall__viewport">
          <div className="wall__track">
            {CHAPTERS.map((ch) => (
              <div className="wall__chapter" key={ch.label}>
                <div className="wall__divider">
                  <span className="mono">{ch.label}</span>
                  <i />
                </div>
                {ch.ids.map((id, j) => {
                  const meta = byId(id);
                  if (!meta) return null;
                  globalIdx += 1;
                  const variant = j % 5;
                  const polaroid = variant === 3;
                  const wide = variant === 4;
                  return (
                    <figure
                      className={[
                        "wall__item",
                        polaroid ? "wall__item--polaroid" : "",
                        wide ? "wall__item--wide" : "",
                        j % 7 === 2 ? "wall__item--overlap" : "",
                      ].join(" ")}
                      key={id}
                      style={{ aspectRatio: meta.ar }}
                      data-cursor-label="view"
                    >
                      <div className="wall__frame">
                        <img
                          src={meta.src}
                          alt={WALL_NOTES[id] || `${meta.cat} frame`}
                          loading="lazy"
                          decoding="async"
                          width={meta.w}
                          height={meta.h}
                        />
                        {polaroid && <Tape style={{ top: "-10px", left: "30%", transform: "rotate(4deg)" }} />}
                      </div>
                      <figcaption>
                        <span className="wall__cap">{WALL_NOTES[id] || "untitled frame"}</span>
                        <span className="mono wall__time">
                          {timeFor(id)} · {String(globalIdx).padStart(2, "0")}
                        </span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
            <div className="wall__end">
              <p className="display display-md">…and that’s just the wall.</p>
              <p className="hand-note">keep scrolling, there’s an exhibition below ↓</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
