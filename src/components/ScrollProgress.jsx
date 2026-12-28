import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../animations/gsapConfig";

/** Thin top progress bar + fixed section counter (01 / 08). */
export default function ScrollProgress({ total = 8 }) {
  const barRef = useRef(null);
  const numRef = useRef(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
        const n = Math.min(total, Math.max(1, Math.ceil(self.progress * total) || 1));
        if (numRef.current) numRef.current.textContent = String(n).padStart(2, "0");
      },
    });

    const sections = gsap.utils.toArray("main > section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const idx = sections.findIndex((s) => s === en.target);
            if (idx >= 0 && numRef.current) {
              numRef.current.textContent = String(idx + 1).padStart(2, "0");
            }
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      st.kill();
      io.disconnect();
    };
  }, [total]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={barRef} />
      </div>
      <div className="section-counter mono" aria-hidden="true">
        <span ref={numRef}>01</span>
        <i>/</i>
        <span>{String(total).padStart(2, "0")}</span>
      </div>
    </>
  );
}
