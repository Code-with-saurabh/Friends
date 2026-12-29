import { useEffect, useRef, useState } from "react";
import { gsap } from "../animations/gsapConfig";

const PRELOAD = [
  "/images/img-034.jpg",
  "/images/img-037.jpg",
  "/images/img-069.jpg",
  "/images/img-001.jpg",
  "/images/img-092.jpg",
  "/images/img-020.jpg",
  "/images/img-074.jpg",
  "/images/img-078.jpg",
  "/images/img-094.jpg",
  "/images/img-099.jpg",
  "/images/img-186.jpg",
  "/images/img-082.jpg",
  "/images/img-087.jpg",
  "/images/img-160.jpg",
  "/images/img-163.jpg",
  "/images/img-014.jpg",
];

export default function Preloader({ onDone }) {
  const rootRef = useRef(null);
  const numRef = useRef(null);
  const barRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let loaded = 0;
    const total = PRELOAD.length + 1; // + fonts
    let fontsDone = false;
    let rafId = 0;
    let display = 0;
    let finished = false;

    const bump = () => {
      loaded += 1;
    };

    PRELOAD.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = bump;
      img.src = src;
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(() => {
      fontsDone = true;
      bump();
    });

    // smooth counter that chases real progress (never lies past 97 until done)
    const tick = () => {
      const target = Math.min(97, Math.round(((loaded + (fontsDone ? 0 : 0)) / total) * 100));
      display += (target - display) * 0.08;
      if (target >= 97 && loaded >= total - 0 && fontsDone) display += (100 - display) * 0.12;
      const v = Math.min(100, Math.round(display));
      setPct(v);
      if (numRef.current) numRef.current.textContent = String(v).padStart(3, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;

      if (v >= 100 && !finished) {
        finished = true;
        exit();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const exit = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          rootRef.current?.remove();
          onDone?.();
        },
      });
      tl.to(".preloader__center", {
        yPercent: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.in",
      })
        .to(
          ".preloader__panel--top",
          { yPercent: -101, duration: 1.05, ease: "power4.inOut" },
          0.25
        )
        .to(
          ".preloader__panel--bottom",
          { yPercent: 101, duration: 1.05, ease: "power4.inOut" },
          0.25
        )
        .set(rootRef.current, { display: "none" });
    };

    // hard safety timeout
    const safety = setTimeout(() => {
      if (!finished) {
        finished = true;
        exit();
      }
    }, 9000);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safety);
    };
  }, [onDone]);

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader__panel preloader__panel--top" />
      <div className="preloader__panel preloader__panel--bottom" />
      <div className="preloader__center">
        <div className="preloader__mosaic">
          {PRELOAD.slice(0, 6).map((src, i) => (
            <img key={src} src={src} alt="" className={`mos-${i}`} />
          ))}
        </div>
        <div className="preloader__meta">
          <span className="mono preloader__label">Loading the archive</span>
          <span className="preloader__num" ref={numRef}>
            000
          </span>
        </div>
        <div className="preloader__bar">
          <span ref={barRef} />
        </div>
        <span className="mono preloader__hint">Friends · 196 frames · one weekend</span>
      </div>
    </div>
  );
}
