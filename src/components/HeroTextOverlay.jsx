import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroTextOverlay = ({ isMobile }) => {
  const containerRef = useRef(null);
  const ahmedRef = useRef(null);
  const salemRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const flashRef = useRef(null);
  const scanRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const master = gsap.timeline({ delay: 1.8 });

      // === Flash ===
      master.fromTo(flashRef.current,
        { opacity: 0 }, { opacity: 0.5, duration: 0.06, ease: "power4.in" }
      );
      master.to(flashRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" });

      // === Red line sweeps in ===
      master.fromTo(lineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.5, ease: "power4.out" },
        "-=0.2"
      );

      // === AHMED — clip reveal from left ===
      const ahmedEl = ahmedRef.current;
      if (ahmedEl) {
        master.fromTo(ahmedEl,
          { clipPath: "inset(0 100% 0 0)", opacity: 1 },
          { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power3.inOut" },
          "-=0.3"
        );
      }

      // === Scan line sweeps ===
      master.fromTo(scanRef.current,
        { top: "-5%" },
        { top: "105%", duration: 0.5, ease: "power1.inOut" },
        "-=0.4"
      );

      // === SALEM — clip reveal from right ===
      const salemEl = salemRef.current;
      if (salemEl) {
        master.fromTo(salemEl,
          { clipPath: "inset(0 0 0 100%)", opacity: 1 },
          { clipPath: "inset(0 0 0 0%)", duration: 0.8, ease: "power3.inOut" },
          "-=0.3"
        );
      }

      // === AI ENGINEER fades up ===
      master.fromTo(titleRef.current,
        { opacity: 0, y: 15, letterSpacing: "0.8em" },
        { opacity: 1, y: 0, letterSpacing: "0.35em", duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

      // === Idle: periodic glitch ===
      const allText = containerRef.current?.querySelectorAll(".hero-text-line");
      if (allText) {
        gsap.timeline({ repeat: -1, repeatDelay: 5, delay: 5 })
          .to(allText, { x: -4, skewX: 2, opacity: 0.6, duration: 0.05 })
          .to(allText, { x: 3, skewX: -1, opacity: 0.8, duration: 0.04 })
          .to(allText, { x: 0, skewX: 0, opacity: 1, duration: 0.06 })
          .to(allText, { x: 2, opacity: 0.5, duration: 0.03, delay: 0.1 })
          .to(allText, { x: 0, opacity: 1, duration: 0.04 });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const fontSize = isMobile ? "14vw" : "10vw";

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-[4] pointer-events-none select-none overflow-hidden"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: isMobile ? "4%" : "5%",
      }}
    >
      {/* Flash */}
      <div ref={flashRef} style={{
        position: "absolute", inset: 0, background: "white",
        opacity: 0, pointerEvents: "none", zIndex: 10,
      }} />

      {/* Vertical scan line */}
      <div ref={scanRef} style={{
        position: "absolute", left: 0, top: "-5%",
        width: "100%", height: "3px",
        background: "linear-gradient(90deg, transparent, rgba(255,50,50,0.6), rgba(255,255,255,0.9), rgba(255,50,50,0.6), transparent)",
        filter: "blur(1px)", zIndex: 5, pointerEvents: "none",
        boxShadow: "0 0 20px rgba(255,0,0,0.5)",
      }} />

      {/* Red accent line */}
      <div ref={lineRef} style={{
        width: isMobile ? "40px" : "70px",
        height: "3px",
        background: "linear-gradient(90deg, #ff0000, #ff4444, transparent)",
        marginBottom: isMobile ? "10px" : "14px",
        transformOrigin: "left center",
        opacity: 0,
        boxShadow: "0 0 15px rgba(255,0,0,0.7), 0 0 30px rgba(255,0,0,0.3)",
      }} />

      {/* AHMED */}
      <div
        ref={ahmedRef}
        className="hero-text-line"
        style={{
          fontSize,
          fontWeight: 900,
          fontFamily: "'Inter', 'Impact', 'Arial Black', sans-serif",
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          color: "rgba(230, 225, 215, 0.13)",
          clipPath: "inset(0 100% 0 0)",
        }}
      >
        AHMED
      </div>

      {/* SALEM */}
      <div
        ref={salemRef}
        className="hero-text-line"
        style={{
          fontSize,
          fontWeight: 900,
          fontFamily: "'Inter', 'Impact', 'Arial Black', sans-serif",
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          color: "transparent",
          WebkitTextStroke: isMobile
            ? "1.5px rgba(230, 225, 215, 0.15)"
            : "2px rgba(230, 225, 215, 0.13)",
          marginBottom: isMobile ? "8px" : "12px",
          clipPath: "inset(0 0 0 100%)",
        }}
      >
        SALEM
      </div>

      {/* AI ENGINEER */}
      <div ref={titleRef} style={{
        fontSize: isMobile ? "0.7rem" : "1.15rem",
        fontWeight: 700,
        fontFamily: "'Inter', sans-serif",
        letterSpacing: "0.35em",
        textTransform: "uppercase",
        background: "linear-gradient(90deg, #ff3333, #ffffff 50%, #ff3333)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: "drop-shadow(0 0 10px rgba(255,0,0,0.5))",
        whiteSpace: "nowrap",
        opacity: 0,
      }}>
        AI ENGINEER
      </div>
    </div>
  );
};

export default HeroTextOverlay;
