import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { stopScroll, startScroll } from "../animations/scrollEngine";
import { byId } from "../data/imageManifest";

const LightboxContext = createContext(null);

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }) {
  const [state, setState] = useState({ open: false, list: [], index: 0 });

  const open = useCallback((list, index = 0) => {
    setState({ open: true, list, index });
  }, []);

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const next = useCallback(
    () => setState((s) => ({ ...s, index: (s.index + 1) % s.list.length })),
    []
  );
  const prev = useCallback(
    () => setState((s) => ({ ...s, index: (s.index - 1 + s.list.length) % s.list.length })),
    []
  );

  useEffect(() => {
    if (state.open) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [state.open]);

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.open, close, next, prev]);

  return (
    <LightboxContext.Provider value={{ ...state, open: open, close, next, prev }}>
      {children}
      {state.open && <Lightbox {...state} onClose={close} onNext={next} onPrev={prev} />}
    </LightboxContext.Provider>
  );
}

function Lightbox({ list, index, onClose, onNext, onPrev }) {
  const rootRef = useRef(null);
  const imgRef = useRef(null);
  const capRef = useRef(null);
  const item = list[index];
  const meta = item ? byId(item) : null;

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      ).fromTo(
        ".lightbox__frame",
        { clipPath: "inset(12% 8% 12% 8%)", scale: 1.06 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.75, ease: "power4.out" },
        0.1
      );
      return () => {};
    },
    { scope: rootRef }
  );

  // image swap transition
  useGSAP(
    () => {
      if (!imgRef.current) return;
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
      if (capRef.current) {
        gsap.fromTo(capRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 });
      }
    },
    { scope: rootRef, dependencies: [index] }
  );

  if (!item) return null;

  return (
    <div
      className="lightbox"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      data-lenis-prevent
      onClick={(e) => e.target === rootRef.current && onClose()}
    >
      <div className="lightbox__frame" data-cursor="hover" onClick={onClose}>
        <img
          key={item}
          ref={imgRef}
          src={item}
          alt={meta ? `${meta.cat} moment from the Mumbai trip` : "Mumbai trip scrapbook frame"}
          width={meta?.w}
          height={meta?.h}
        />
      </div>

      <div className="lightbox__hud">
        <span className="mono lightbox__counter">
          {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
        </span>
        <button className="lightbox__close mono" onClick={onClose} data-cursor="hover" autoFocus>
          Close ✕
        </button>
      </div>

      <div className="lightbox__foot">
        <p className="mono lightbox__cap" ref={capRef}>
          {meta ? `${meta.id} · ${meta.orient} · ${meta.cat}` : ""}
        </p>
        <div className="lightbox__nav">
          <button onClick={onPrev} aria-label="Previous image" data-cursor="hover">
            ←
          </button>
          <button onClick={onNext} aria-label="Next image" data-cursor="hover">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
