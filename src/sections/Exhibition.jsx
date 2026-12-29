import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { IMAGES, CATS } from "../data/imageManifest";
import { useLightbox } from "../components/Lightbox";
import Magnetic from "../components/Magnetic";

export default function Exhibition() {
  const rootRef = useRef(null);
  const [cat, setCat] = useState("all");
  const lightbox = useLightbox();

  const filtered = useMemo(
    () => (cat === "all" ? IMAGES : IMAGES.filter((i) => i.cat === cat)),
    [cat]
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".exhibit__head > *",
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.9,
          scrollTrigger: { trigger: ".exhibit__head", start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".exhibit__filters > *",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.7,
          scrollTrigger: { trigger: ".exhibit__filters", start: "top 88%" },
        }
      );
    },
    { scope: rootRef }
  );

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".exhibit__card", rootRef.current);
      gsap.fromTo(
        cards,
        { y: 46, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: { each: 0.03, from: "random" },
          ease: "power3.out",
          overwrite: true,
        }
      );
    },
    { scope: rootRef, dependencies: [cat] }
  );

  const switchCat = (key) => {
    if (key === cat) return;
    const grid = rootRef.current.querySelector(".exhibit__grid");
    gsap.to(grid, {
      opacity: 0,
      y: 14,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setCat(key);
        requestAnimationFrame(() => gsap.set(grid, { opacity: 1, y: 0 }));
      },
    });
  };

  const openAt = (i) => lightbox.open(filtered.map((f) => f.src), i);

  return (
    <section className="exhibit section" id="exhibit" ref={rootRef} aria-label="Photo exhibition">
      <header className="exhibit__head section-pad">
        <p className="eyebrow">Section 07 — The exhibition</p>
        <h2 className="display display-lg">
          The full <em>archive</em>
        </h2>
        <p className="lede">
          Every frame we kept — {IMAGES.length} of them. Filter it, wander it, click anything that
          looks back at you.
        </p>
      </header>

      <div className="exhibit__filters" role="tablist" aria-label="Filter frames">
        {CATS.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={cat === c.key}
            className={`exhibit__chip mono ${cat === c.key ? "is-on" : ""}`}
            onClick={() => switchCat(c.key)}
            data-cursor="hover"
          >
            {c.label}
            <span className="exhibit__chip-no">
              {c.key === "all" ? IMAGES.length : IMAGES.filter((i) => i.cat === c.key).length}
            </span>
          </button>
        ))}
        <span className="exhibit__count mono">
          showing {String(filtered.length).padStart(3, "0")} / {IMAGES.length}
        </span>
      </div>

      <div className="exhibit__grid" key={cat}>
        {filtered.map((img, i) => (
          <button
            className={`exhibit__card exhibit__card--${img.orient}`}
            key={img.id}
            onClick={() => openAt(i)}
            data-cursor-label="open"
            aria-label={`Open frame ${img.id}`}
          >
            <img
              src={img.src}
              alt={`${img.cat} moment from the Mumbai trip`}
              loading="lazy"
              decoding="async"
              width={img.w}
              height={img.h}
            />
            <span className="exhibit__card-hud">
              <span className="mono">{img.id}</span>
              <span className="mono">{img.cat}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="exhibit__foot">
        <p className="hand-note">psst — use ← → keys once something’s open</p>
        <Magnetic strength={0.3}>
          <button
            className="exhibit__random mono"
            data-cursor="hover"
            onClick={() => openAt(Math.floor(Math.random() * filtered.length))}
          >
            Surprise me ↻
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
