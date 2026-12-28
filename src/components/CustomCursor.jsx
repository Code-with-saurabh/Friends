import { useEffect, useRef } from "react";

/**
 * Contextual cursor: a fast dot + a lagging ring that grows on
 * interactive elements and shows labels on media (data-cursor="view").
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    let raf = 0;
    let visible = false;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        document.documentElement.classList.add("cursor-on");
        ringPos.x = pos.x;
        ringPos.y = pos.y;
      }
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const setState = (target) => {
      const labelEl = target?.closest?.("[data-cursor-label]");
      const hoverEl = target?.closest?.("[data-cursor='hover'], a, button");
      ring.classList.toggle("is-label", !!labelEl);
      ring.classList.toggle("is-hover", !labelEl && !!hoverEl);
      if (labelEl && label) label.textContent = labelEl.getAttribute("data-cursor-label") || "view";
    };

    const onOver = (e) => setState(e.target);
    const onOut = (e) => {
      if (!e.relatedTarget) {
        ring.classList.remove("is-label", "is-hover");
        visible = false;
        document.documentElement.classList.remove("cursor-on");
      } else setState(e.relatedTarget);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.documentElement.classList.remove("cursor-on");
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-label" ref={labelRef}>
          view
        </span>
      </div>
    </>
  );
}
