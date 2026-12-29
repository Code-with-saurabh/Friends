import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../animations/gsapConfig";
import { getLenis } from "../animations/scrollEngine";

const LINKS = [
  { id: "intro", label: "The Intro", img: "/images/img-034.jpg" },
  { id: "story", label: "The Story", img: "/images/img-037.jpg" },
  { id: "crew", label: "The Crew", img: "/images/img-163.jpg" },
  { id: "wall", label: "The Memory Wall", img: "/images/img-082.jpg" },
  { id: "moments", label: "Legendary Moments", img: "/images/img-186.jpg" },
  { id: "quotes", label: "The Quotes", img: "/images/img-074.jpg" },
  { id: "exhibit", label: "The Exhibition", img: "/images/img-052.jpg" },
  { id: "finale", label: "The Final Chapter", img: "/images/img-087.jpg" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef(null);
  const previewRef = useRef(null);
  const rootRef = useRef(null);

  useGSAP(
    () => {
      if (open) {
        gsap.set(overlayRef.current, { display: "flex" });
        gsap.fromTo(
          overlayRef.current,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" }
        );
        gsap.fromTo(
          ".navlink",
          { yPercent: 110 },
          { yPercent: 0, duration: 0.7, stagger: 0.05, ease: "power3.out", delay: 0.25 }
        );
        gsap.fromTo(
          ".nav__preview",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.6, delay: 0.4 }
        );
      } else if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.55,
          ease: "power4.inOut",
          onComplete: () => gsap.set(overlayRef.current, { display: "none" }),
        });
      }
    },
    { scope: rootRef, dependencies: [open] }
  );

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && open && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { duration: 1.7 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const hoverPreview = (img) => {
    if (!previewRef.current) return;
    const el = previewRef.current;
    if (el.getAttribute("src") !== img) {
      gsap.to(el, {
        opacity: 0,
        duration: 0.18,
        onComplete: () => {
          el.src = img;
          gsap.to(el, { opacity: 1, duration: 0.35 });
        },
      });
    }
  };

  return (
    <div className="nav-root" ref={rootRef}>
      <header className="nav">
        <a
          className="nav__logo"
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            go("intro");
          }}
          data-cursor="hover"
        >
          <span className="nav__logo-mark">
            F<i className="ldot ldot--r" />R<i className="ldot ldot--b" />I
            <i className="ldot ldot--y" />E<i className="ldot ldot--r" />N
            <i className="ldot ldot--b" />D<i className="ldot ldot--y" />S
          </span>
          <span className="nav__logo-sub mono">a scrapbook</span>
        </a>

        <div className="nav__right">
          <span className="nav__tag mono">Bombay · Dec 2026</span>
          <button
            className="nav__toggle mono"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Open index"
            data-cursor="hover"
          >
            {open ? "Close" : "Index"}
          </button>
        </div>
      </header>

      <div className="nav__overlay" ref={overlayRef} style={{ display: "none" }}>
        <div className="nav__list">
          {LINKS.map((l, i) => (
            <button
              key={l.id}
              className="navlink"
              onMouseEnter={() => hoverPreview(l.img)}
              onClick={() => go(l.id)}
              data-cursor="hover"
            >
              <span className="navlink__no mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="navlink__label display display-md">{l.label}</span>
            </button>
          ))}
        </div>
        <div className="nav__preview-wrap">
          <img className="nav__preview" ref={previewRef} src={LINKS[0].img} alt="" />
          <p className="hand nav__preview-note">pick a chapter →</p>
        </div>
      </div>
    </div>
  );
}
