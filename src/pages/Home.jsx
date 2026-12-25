import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

// ═══════════════════════════════════════════════════════════════
// CUSTOM HOOKS FOR ANIMATIONS
// ═══════════════════════════════════════════════════════════════

function useInView(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

function useCountUp(end, duration = 2000, isVisible = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, isVisible]);

  return count;
}

// ═══════════════════════════════════════════════════════════════
// HERO SECTION
// ═══════════════════════════════════════════════════════════════

function Hero() {
  const [heroRef, heroVisible] = useInView();

  return (
    <section id="top" ref={heroRef} style={{
      maxWidth: "1280px",
      margin: "0 auto",
      paddingLeft: "clamp(20px, 5vw, 64px)",
      paddingRight: "clamp(20px, 5vw, 64px)",
      paddingTop: "clamp(16px, 2.500vw, 32px)",
      paddingBottom: "56px"
    }}>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: "24px 48px"
      }}>
        <h1
          className={`fade-in ${heroVisible ? 'visible' : ''}`}
          style={{
            margin: 0,
            flex: "999 1 560px",
            fontSize: "clamp(36px, 6.900vw, 98px)",
            lineHeight: 0.98,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.02em"
          }}
        >
          Car trouble?<br />
          <span className="gradient-text">Get a fair-price fix.</span>
        </h1>
        <div
          className={`fade-in stagger-2 ${heroVisible ? 'visible' : ''}`}
          style={{ flex: "1 1 300px", maxWidth: "400px" }}
        >
          <p style={{ margin: "0 0 18px", fontSize: "19px", lineHeight: 1.5, color: "#4A505C" }}>
            Repair and service for BMW, Mercedes, Audi and Volvo in Ronkonkoma, Long Island.
          </p>
          <Link
            to="/contact"
            className="b btn-shimmer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "56px",
              padding: "0 30px",
              background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
              color: "#15171C",
              fontSize: "19px",
              fontWeight: 800,
              fontStyle: "italic",
              textDecoration: "none",
              whiteSpace: "nowrap",
              clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
            }}
          >
            Get a free appointment
          </Link>
        </div>
      </div>

      <div className="stage" style={{ position: "relative" }}>
        <div className="art" style={{ position: "relative" }}>
          <svg className="roof" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <path d="M640 0L1056 268V384L640 116L224 384V268Z" fill="#FFD400" />
          </svg>
          <img
            className={`car ${heroVisible ? 'float' : ''}`}
            src="/assets/fd760e62-d63c-4983-b64e-55a5f617561d.webp"
            alt="Silver coupe seen from the side, with yellow brake calipers"
            style={{ position: "absolute", display: "block", height: "auto" }}
          />
          <svg className="lines" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice">
            <path d="M232 74C420 60 600 110 707 237" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="707" cy="237" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
            <path d="M120 372C130 430 200 420 233 375" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="233" cy="375" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
            <path d="M252 508C260 440 320 420 372 370" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="372" cy="370" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
            <path d="M644 500C660 470 630 430 644 388" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="644" cy="388" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
            <path d="M960 500C960 440 930 400 887 370" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="887" cy="370" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
            <path d="M1050 84C980 90 930 170 912 272" fill="none" stroke="#15171C" strokeWidth="2" />
            <circle cx="912" cy="272" r="8" fill="#FFD400" stroke="#15171C" strokeWidth="4" />
          </svg>
        </div>

        <div className="labels">
          <ServiceLabel className="c0" title="Diagnostics" desc="Engine, transmission, exhaust and sensor codes, read back." link="/diagnostic" delay={1} />
          <ServiceLabel className="c1" title="Upgrades" desc="Turbo kits, cold-air intakes, exhausts and tuners." link="/upgrades" delay={2} />
          <ServiceLabel className="c2" title="Wheel bearings" desc="Checked for wear." link="/inspection" delay={3} />
          <ServiceLabel className="c3" title="Fluid leaks" desc="Oil, transmission fluid and other leaks." link="/inspection" delay={4} />
          <ServiceLabel className="c4" title="Brakes" desc="Pads and brake lines. The check is free." link="/inspection" delay={5} />
          <ServiceLabel className="c5" title="Engine" desc="Hoses, pulleys and belts checked for cracks." link="/inspection" delay={6} />
        </div>
      </div>
    </section>
  );
}

function ServiceLabel({ className, title, desc, link, delay }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={`co ${className} scale-in stagger-${delay} ${isVisible ? 'visible' : ''}`}
      style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}
    >
      <Link
        to={link}
        aria-label={`Learn more about ${title}`}
        className="plus pulse-glow"
        style={{
          flex: "none",
          width: "44px",
          height: "44px",
          padding: 0,
          border: "2px solid #15171C",
          borderRadius: "50%",
          background: "#FFFFFF",
          color: "#15171C",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          textDecoration: "none"
        }}
      >
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M9 1v16M1 9h16" />
        </svg>
      </Link>
      <div>
        <h2 style={{ margin: 0, fontSize: "21px", lineHeight: 1.2, fontWeight: 800 }}>{title}</h2>
        <p style={{ margin: "4px 0 0", fontSize: "16px", lineHeight: 1.4, color: "#4A505C" }}>{desc}</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// STATS SECTION (NEW)
// ═══════════════════════════════════════════════════════════════

function Stats() {
  const [ref, isVisible] = useInView();
  const years = useCountUp(10, 1500, isVisible);
  const satisfaction = useCountUp(100, 2000, isVisible);
  const repairs = useCountUp(5000, 2500, isVisible);

  return (
    <section ref={ref} style={{
      background: "linear-gradient(135deg, #15171C 0%, #1E2027 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "-50%",
        right: "-10%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(255,212,0,0.08) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(48px, 6vw, 72px)",
        paddingBottom: "clamp(48px, 6vw, 72px)",
        position: "relative"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px",
          textAlign: "center"
        }}>
          <StatItem number={years} suffix="+" label="Years Experience" delay={1} isVisible={isVisible} />
          <StatItem number={satisfaction} suffix="%" label="Satisfaction" delay={2} isVisible={isVisible} />
          <StatItem number={repairs} suffix="+" label="Repairs Completed" delay={3} isVisible={isVisible} />
        </div>
      </div>
    </section>
  );
}

function StatItem({ number, suffix, label, delay, isVisible }) {
  return (
    <div className={`fade-in stagger-${delay} ${isVisible ? 'visible' : ''}`}>
      <div style={{
        fontSize: "clamp(48px, 8vw, 72px)",
        fontWeight: 900,
        fontStyle: "italic",
        color: "#FFD400",
        lineHeight: 1
      }} className="stat-counter">
        {number}{suffix}
      </div>
      <div style={{
        marginTop: "8px",
        fontSize: "16px",
        fontWeight: 600,
        color: "rgba(255,255,255,0.7)",
        textTransform: "uppercase",
        letterSpacing: "0.1em"
      }}>
        {label}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// HOW IT WORKS SECTION
// ═══════════════════════════════════════════════════════════════

function HowItWorks() {
  const [ref, isVisible] = useInView();
  const steps = [
    { num: "01", title: "Show us", desc: "Send a message with a photo or video of the problem." },
    { num: "02", title: "We call you", desc: "Expect a free call from us to talk it through." },
    { num: "03", title: "Bring it in", desc: "Your diagnosis and brake check are free." }
  ];

  return (
    <section ref={ref} style={{
      background: "linear-gradient(135deg, #FAFBFC 0%, #F2F4F6 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "6px",
        background: "linear-gradient(90deg, #FFD400 0%, #FFE566 50%, transparent 100%)"
      }} />
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(56px, 7vw, 80px)",
        paddingBottom: "clamp(56px, 7vw, 80px)"
      }}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="eyebrow">Simple Process</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic",
            color: "#15171C"
          }}>
            How the free appointment works
          </h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "32px"
        }}>
          {steps.map((step, i) => (
            <div
              key={i}
              className={`card-hover fade-in stagger-${i + 1} ${isVisible ? 'visible' : ''}`}
              style={{
                background: "#FFFFFF",
                padding: "32px",
                borderRadius: "20px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                borderTop: "4px solid #FFD400",
                position: "relative"
              }}
            >
              <div className="section-num">{step.num}</div>
              <h3 style={{ margin: "0 0 12px", fontSize: "26px", lineHeight: 1.2, fontWeight: 800, fontStyle: "italic", color: "#15171C" }}>
                {step.title}
              </h3>
              <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: "#4A505C" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// INSPECTION PREVIEW (Enhanced with beautiful brake disc effects)
// ═══════════════════════════════════════════════════════════════

function InspectionPreview() {
  const [ref, isVisible] = useInView();
  const items = ["Engine hoses", "Pulleys and belts", "Engine oil leaks", "Transmission fluid leaks", "Wheel bearing wear", "Brake pads and lines"];

  return (
    <section ref={ref} style={{ background: "#FFFFFF", position: "relative" }}>
      {/* Background decorative gradient */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "0",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(255,212,0,0.08) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(64px, 8vw, 112px)",
        paddingBottom: "clamp(64px, 8vw, 112px)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "48px 72px",
        position: "relative"
      }}>
        {/* Enhanced Brake Disc Container with beautiful effects */}
        <div className={`fade-in-left ${isVisible ? 'visible' : ''}`} style={{
          flex: "1 1 420px",
          minWidth: 0,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px"
        }}>
          {/* Animated rotating ring - outer */}
          <div style={{
            position: "absolute",
            width: "90%",
            aspectRatio: "1",
            border: "2px dashed rgba(255,212,0,0.3)",
            borderRadius: "50%",
            animation: isVisible ? "spinSlow 20s linear infinite" : "none"
          }} />

          {/* Animated rotating ring - middle */}
          <div style={{
            position: "absolute",
            width: "75%",
            aspectRatio: "1",
            border: "1px solid rgba(21,23,28,0.1)",
            borderRadius: "50%",
            animation: isVisible ? "spinReverse 15s linear infinite" : "none"
          }} />

          {/* Pulsing glow ring */}
          <div style={{
            position: "absolute",
            width: "60%",
            aspectRatio: "1",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,212,0,0.15) 0%, transparent 70%)",
            animation: isVisible ? "pulse 3s ease-in-out infinite" : "none"
          }} />

          {/* Speed lines - decorative */}
          <svg style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            overflow: "visible",
            opacity: isVisible ? 1 : 0,
            transition: "opacity 1s ease 0.5s"
          }} viewBox="0 0 400 400">
            {/* Speed lines radiating outward */}
            <line x1="50" y1="200" x2="10" y2="200" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" opacity="0.6">
              <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite" />
            </line>
            <line x1="60" y1="140" x2="25" y2="110" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" opacity="0.4">
              <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2.5s" repeatCount="indefinite" />
            </line>
            <line x1="60" y1="260" x2="25" y2="290" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" opacity="0.5">
              <animate attributeName="opacity" values="0.5;0.15;0.5" dur="1.8s" repeatCount="indefinite" />
            </line>
            <line x1="90" y1="80" x2="60" y2="40" stroke="#FFD400" strokeWidth="1.5" strokeLinecap="round" opacity="0.3">
              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
            </line>
            <line x1="90" y1="320" x2="60" y2="360" stroke="#FFD400" strokeWidth="1.5" strokeLinecap="round" opacity="0.3">
              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2.2s" repeatCount="indefinite" />
            </line>
          </svg>

          {/* Floating particles */}
          <div style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            pointerEvents: "none"
          }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{
                position: "absolute",
                width: "6px",
                height: "6px",
                background: "#FFD400",
                borderRadius: "50%",
                left: `${15 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
                opacity: isVisible ? 0.6 : 0,
                animation: isVisible ? `floatParticle ${3 + i * 0.5}s ease-in-out infinite ${i * 0.3}s` : "none",
                boxShadow: "0 0 10px rgba(255,212,0,0.5)"
              }} />
            ))}
          </div>

          {/* Performance badge */}
          <div style={{
            position: "absolute",
            top: "0",
            right: "0",
            background: "linear-gradient(135deg, #15171C 0%, #2A2D35 100%)",
            color: "#FFD400",
            padding: "10px 16px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease 0.8s",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            zIndex: 10
          }}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 1v5M7 9v4M1 7h5M9 7h4" />
            </svg>
            Premium Parts
          </div>

          {/* RPM indicator */}
          <div style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            background: "#FFFFFF",
            border: "2px solid #E8EAED",
            padding: "14px 20px",
            borderRadius: "14px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-30px)",
            transition: "all 0.6s ease 1s",
            zIndex: 10
          }}>
            <div style={{ fontSize: "10px", fontWeight: 700, color: "#4A505C", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>
              Inspection Time
            </div>
            <div style={{ fontSize: "24px", fontWeight: 900, fontStyle: "italic", color: "#15171C", lineHeight: 1 }}>
              15 <span style={{ fontSize: "12px", color: "#FFD400" }}>min</span>
            </div>
          </div>

          {/* The brake disc image */}
          <div className="img-reveal" style={{ position: "relative", zIndex: 2 }}>
            <img
              src="/assets/2408c6eb-ec8b-46a5-b657-b04233ef8334.svg"
              alt="Drilled brake disc with a yellow caliper"
              style={{
                display: "block",
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.15))"
              }}
            />
          </div>
        </div>

        {/* CSS Animations */}
        <style>{`
          @keyframes spinSlow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes spinReverse {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.1); opacity: 0.5; }
          }
          @keyframes floatParticle {
            0%, 100% { transform: translateY(0) translateX(0); }
            25% { transform: translateY(-15px) translateX(5px); }
            50% { transform: translateY(-5px) translateX(-5px); }
            75% { transform: translateY(-20px) translateX(3px); }
          }
        `}</style>
        <div className={`fade-in-right ${isVisible ? 'visible' : ''}`} style={{ flex: "1 1 440px", minWidth: 0 }}>
          <span className="eyebrow">01 — Inspection</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(38px, 5vw, 68px)",
            lineHeight: 1.02,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.01em",
            textWrap: "balance"
          }}>
            We look where you can't
          </h2>
          <p style={{ margin: "18px 0 20px", fontSize: "19px", lineHeight: 1.55, color: "#4A505C" }}>
            We go over the underside of the engine by eye and check the parts that wear.
          </p>
          <ul style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            columnGap: "32px"
          }}>
            {items.map((item, i) => (
              <li key={i} className={`fade-in stagger-${Math.min(i + 1, 6)} ${isVisible ? 'visible' : ''}`} style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "16px 0",
                borderBottom: "2px solid #E8EAED",
                fontSize: "21px",
                lineHeight: 1.3,
                fontWeight: 600
              }}>
                <svg width="26" height="26" aria-hidden="true" style={{ flex: "none" }}>
                  <rect width="26" height="26" rx="6" fill="#FFD400" />
                  <path d="M6 13L11 18L20 8" fill="none" stroke="#15171C" strokeWidth="3" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/inspection"
            className="b btn-shimmer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "56px",
              padding: "0 30px",
              marginTop: "28px",
              background: "#15171C",
              color: "#FFFFFF",
              fontSize: "19px",
              fontWeight: 800,
              fontStyle: "italic",
              textDecoration: "none",
              whiteSpace: "nowrap",
              clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
            }}
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// DIAGNOSTIC PREVIEW
// ═══════════════════════════════════════════════════════════════

function DiagnosticPreview() {
  const [ref, isVisible] = useInView();
  const scans = ["Engine", "Brakes", "Transmission", "Exhaust", "Fuel injection", "Coolant", "Air flow", "Sensors"];

  return (
    <section ref={ref} style={{ background: "#F2F4F6" }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(64px, 8vw, 112px)",
        paddingBottom: "clamp(64px, 8vw, 112px)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "48px 72px"
      }}>
        <div className={`fade-in-left ${isVisible ? 'visible' : ''}`} style={{ flex: "1 1 400px", minWidth: 0 }}>
          <span className="eyebrow">02 — Diagnostic</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(38px, 5vw, 68px)",
            lineHeight: 1.02,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.01em",
            textWrap: "balance"
          }}>
            Warning light on? <span className="gradient-text">Let's read it</span>
          </h2>
          <p style={{ margin: "18px 0 28px", fontSize: "19px", lineHeight: 1.55, color: "#4A505C", maxWidth: "34em" }}>
            Your car stores a code when something goes wrong. We test almost every major component and read those codes back, so the repair starts from the fault and not from a guess.
          </p>
          <Link
            to="/diagnostic"
            className="b btn-shimmer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "56px",
              padding: "0 30px",
              background: "#15171C",
              color: "#FFFFFF",
              fontSize: "19px",
              fontWeight: 800,
              fontStyle: "italic",
              textDecoration: "none",
              whiteSpace: "nowrap",
              clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
            }}
          >
            Book a free diagnosis
          </Link>
        </div>
        <div className={`fade-in-right ${isVisible ? 'visible' : ''} glass-card`} style={{
          flex: "1 1 440px",
          minWidth: 0,
          padding: "32px",
          borderRadius: "24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08)"
        }}>
          <p style={{
            margin: "0 0 20px",
            fontSize: "22px",
            lineHeight: 1.2,
            fontWeight: 800,
            fontStyle: "italic",
            color: "#15171C",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(255,212,0,0.3)"
            }}>
              <svg width="20" height="20" fill="none" stroke="#15171C" strokeWidth="2.5">
                <path d="M9 1v7M5 5h8M17 10c0 4-3 7-7 7s-7-3-7-7 3-7 7-7" />
              </svg>
            </span>
            What we scan
          </p>
          <ul style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "10px"
          }}>
            {scans.map((scan, i) => (
              <li key={i} className={`scale-in stagger-${Math.min(i + 1, 6)} ${isVisible ? 'visible' : ''}`} style={{
                padding: "16px 18px",
                background: "linear-gradient(135deg, #F8F9FA 0%, #F2F4F6 100%)",
                fontSize: "17px",
                lineHeight: 1.25,
                fontWeight: 600,
                borderRadius: "12px",
                borderLeft: "4px solid #FFD400",
                color: "#15171C",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}>
                {scan}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// UPGRADES PREVIEW
// ═══════════════════════════════════════════════════════════════

function UpgradesPreview() {
  const [ref, isVisible] = useInView();
  const upgrades = ["Engine tune-up", "Turbo kit or supercharger", "Cold-air intake", "Aftermarket exhaust", "Engine tuner"];

  return (
    <>
      <section ref={ref} style={{
        background: "linear-gradient(180deg, #F2F4F6 0%, #E8EAED 100%)",
        overflow: "hidden",
        position: "relative"
      }}>
        <div style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(255,212,0,0.15) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(56px, 7vw, 96px)",
          position: "relative",
          zIndex: 1
        }}>
          <div className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 64px" }}>
            <div style={{ flex: "999 1 460px" }}>
              <span className="eyebrow">03 — Upgrades</span>
              <h2 style={{
                margin: "16px 0 0",
                fontSize: "clamp(38px, 5vw, 68px)",
                lineHeight: 1.02,
                fontWeight: 900,
                fontStyle: "italic",
                letterSpacing: "-0.01em",
                textWrap: "balance",
                color: "#15171C"
              }}>
                Same car, <span className="gradient-text">more go</span>
              </h2>
            </div>
            <p style={{ margin: 0, flex: "1 1 280px", maxWidth: "380px", fontSize: "19px", lineHeight: 1.5, color: "#4A505C" }}>
              Tap the ones you want. They go straight into your appointment request.
            </p>
          </div>
          <div className="up" style={{ marginTop: "36px" }}>
            <div className={`upc fade-in-left ${isVisible ? 'visible' : ''} img-reveal`} style={{ position: "relative" }}>
              <svg aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "auto", overflow: "visible" }} viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice">
                <path d="M595 -70L1120 262V400L595 72L70 400V262Z" fill="#FFD400" fillOpacity="0.15" />
              </svg>
              <img
                src="/assets/46c8afcb-008e-4805-adf0-bb2d305dc01d.webp"
                alt="Yellow coupe with black racing stripes and a rear wing"
                style={{ position: "relative", display: "block", width: "100%", height: "auto" }}
              />
            </div>
            <ul className={`upl fade-in-right ${isVisible ? 'visible' : ''}`} style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {upgrades.map((upgrade, i) => {
                const icons = [
                  <path key="tune" d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-7.07l-2.83 2.83M9.76 14.24l-2.83 2.83m12-2.83l-2.83-2.83M9.76 9.76L6.93 6.93" />,
                  <path key="turbo" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />,
                  <path key="air" d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />,
                  <path key="exhaust" d="M4 10h4m-4 4h6m-6 4h8M14 6c2 0 4 1 4 4v8c0 1-1 2-2 2h-2c-1 0-2-1-2-2v-2" />,
                  <path key="tuner" d="M12 3v18m-6-6l6-6 6 6M6 9l6-6 6 6" />
                ];

                return (
                  <li key={i} style={{ marginBottom: "16px" }}>
                    <Link
                      to="/upgrades"
                      aria-label={`Learn about ${upgrade}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                        padding: "24px 28px",
                        background: "linear-gradient(135deg, #FFFFFF 0%, #FAFBFC 100%)",
                        borderRadius: "20px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                        textDecoration: "none",
                        position: "relative",
                        overflow: "hidden",
                        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
                      }}
                      className="upgrade-card"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
                        e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.12)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0) scale(1)";
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
                      }}
                    >
                      {/* Gradient border accent */}
                      <div style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "5px",
                        background: "linear-gradient(180deg, #FFD400 0%, #FF9500 100%)",
                        borderRadius: "20px 0 0 20px"
                      }} />

                      {/* Number badge */}
                      <div style={{
                        flex: "none",
                        width: "56px",
                        height: "56px",
                        background: "linear-gradient(135deg, #15171C 0%, #2A2D35 100%)",
                        borderRadius: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative"
                      }}>
                        <span style={{
                          position: "absolute",
                          top: "-6px",
                          right: "-6px",
                          width: "22px",
                          height: "22px",
                          background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
                          borderRadius: "50%",
                          fontSize: "11px",
                          fontWeight: 800,
                          color: "#15171C",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 2px 8px rgba(255,212,0,0.4)"
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <svg width="24" height="24" fill="none" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          {icons[i]}
                        </svg>
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <span style={{
                          display: "block",
                          fontSize: "clamp(18px, 2vw, 22px)",
                          lineHeight: 1.2,
                          fontWeight: 800,
                          fontStyle: "italic",
                          color: "#15171C"
                        }}>
                          {upgrade}
                        </span>
                        <span style={{
                          display: "block",
                          marginTop: "4px",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#4A505C",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em"
                        }}>
                          Performance upgrade
                        </span>
                      </div>

                      {/* Arrow */}
                      <div style={{
                        flex: "none",
                        width: "44px",
                        height: "44px",
                        background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 4px 16px rgba(255,212,0,0.3)",
                        transition: "transform 0.3s ease"
                      }}>
                        <svg width="20" height="20" fill="none" stroke="#15171C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14m-6-6l6 6-6 6" />
                        </svg>
                      </div>

                      {/* Hover glow effect */}
                      <div style={{
                        position: "absolute",
                        top: "50%",
                        right: "20%",
                        width: "150px",
                        height: "150px",
                        background: "radial-gradient(circle, rgba(255,212,0,0.1) 0%, transparent 70%)",
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                        opacity: 0.5
                      }} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <BrandsSection />
    </>
  );
}

function BrandsSection() {
  const [ref, isVisible] = useInView();

  const brands = [
    { name: "BMW", tagline: "The Ultimate Driving Machine" },
    { name: "Mercedes", tagline: "The Best or Nothing" },
    { name: "Audi", tagline: "Vorsprung durch Technik" },
    { name: "Volvo", tagline: "For Life" }
  ];

  return (
    <section ref={ref} style={{
      background: "linear-gradient(180deg, #FAFBFC 0%, #FFFFFF 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "120%",
        height: "120%",
        background: "radial-gradient(ellipse at center, rgba(255,212,0,0.08) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(72px, 9vw, 120px)",
        paddingBottom: "clamp(72px, 9vw, 120px)",
        position: "relative",
        zIndex: 1
      }}>
        {/* Header */}
        <div className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            display: "inline-block",
            padding: "8px 20px",
            background: "linear-gradient(135deg, #FFD400 0%, #FFE566 100%)",
            borderRadius: "50px",
            fontSize: "14px",
            fontWeight: 700,
            color: "#15171C",
            marginBottom: "16px",
            letterSpacing: "0.05em",
            textTransform: "uppercase"
          }}>
            Specializing In
          </span>
          <h2 style={{
            margin: 0,
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.2,
            fontWeight: 900,
            fontStyle: "italic",
            color: "#15171C"
          }}>
            What do you drive?
          </h2>
        </div>

        {/* Brand Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px"
        }}>
          {brands.map((brand, i) => (
            <Link
              key={brand.name}
              to="/contact"
              className={`fade-in-up stagger-${i + 1} ${isVisible ? 'visible' : ''}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 24px",
                background: "#FFFFFF",
                borderRadius: "20px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                border: "2px solid transparent",
                textDecoration: "none",
                transition: "all 0.3s ease",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,212,0,0.2)";
                e.currentTarget.style.borderColor = "#FFD400";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              {/* Yellow accent on hover */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #FFD400 0%, #FFE566 100%)",
                opacity: 0.8
              }} />

              <span style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 900,
                fontStyle: "italic",
                letterSpacing: "-0.02em",
                color: "#15171C",
                marginBottom: "8px"
              }}>
                {brand.name}
              </span>
              <span style={{
                fontSize: "14px",
                color: "#4A505C",
                fontStyle: "italic",
                opacity: 0.8
              }}>
                {brand.tagline}
              </span>

              {/* Arrow icon */}
              <div style={{
                position: "absolute",
                bottom: "16px",
                right: "16px",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "#F2F4F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease"
              }}>
                <svg width="16" height="16" fill="none" stroke="#15171C" strokeWidth="2">
                  <path d="M4 12L12 4M12 4H6M12 4V10" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`fade-in stagger-5 ${isVisible ? 'visible' : ''}`} style={{
          textAlign: "center",
          marginTop: "48px"
        }}>
          <p style={{
            margin: "0 0 20px",
            fontSize: "18px",
            color: "#4A505C"
          }}>
            Don't see your car? We also service other European makes.
          </p>
          <Link
            to="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              background: "#15171C",
              color: "#FFFFFF",
              fontSize: "16px",
              fontWeight: 700,
              textDecoration: "none",
              borderRadius: "10px",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#FFD400";
              e.currentTarget.style.color = "#15171C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#15171C";
              e.currentTarget.style.color = "#FFFFFF";
            }}
          >
            Contact Us
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 8h8M8 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// TESTIMONIALS SECTION (NEW)
// ═══════════════════════════════════════════════════════════════

function Testimonials() {
  const [ref, isVisible] = useInView();
  const testimonials = [
    {
      name: "Michael R.",
      car: "BMW M3",
      text: "Best European auto shop on Long Island. They diagnosed my M3's issue when two other shops couldn't figure it out. Fair prices, honest service.",
      rating: 5
    },
    {
      name: "Sarah K.",
      car: "Mercedes C300",
      text: "I've been coming here for 3 years. They treat my car like it's their own. The free brake check saved me from an expensive repair!",
      rating: 5
    },
    {
      name: "David L.",
      car: "Audi S4",
      text: "Professional, knowledgeable, and fast. They installed my cold air intake and tuned my S4 perfectly. Night and day difference.",
      rating: 5
    }
  ];

  return (
    <section ref={ref} style={{
      background: "linear-gradient(135deg, #15171C 0%, #1E2027 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute",
        bottom: "-30%",
        left: "-10%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(255,212,0,0.1) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(64px, 8vw, 112px)",
        paddingBottom: "clamp(64px, 8vw, 112px)",
        position: "relative"
      }}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ textAlign: "center", marginBottom: "48px" }}>
          <span className="eyebrow" style={{ background: "rgba(255,212,0,0.15)", borderColor: "rgba(255,212,0,0.4)", color: "#FFD400" }}>Testimonials</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic",
            color: "#FFFFFF"
          }}>
            What our customers say
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "28px"
        }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`fade-in stagger-${i + 1} ${isVisible ? 'visible' : ''}`}
              style={{
                position: "relative",
                padding: "3px",
                borderRadius: "28px",
                background: `linear-gradient(135deg, rgba(255,212,0,${0.3 + i * 0.1}) 0%, rgba(255,180,0,0.1) 50%, rgba(255,212,0,${0.2 + i * 0.1}) 100%)`,
                transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Inner card */}
              <div style={{
                background: "linear-gradient(135deg, #1E2027 0%, #15171C 100%)",
                borderRadius: "25px",
                padding: "32px",
                height: "100%",
                position: "relative",
                overflow: "hidden"
              }}>
                {/* Decorative quote mark */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  right: "24px",
                  fontSize: "120px",
                  fontFamily: "Georgia, serif",
                  fontWeight: 700,
                  color: "rgba(255,212,0,0.08)",
                  lineHeight: 1,
                  pointerEvents: "none"
                }}>"</div>

                {/* Glow effect */}
                <div style={{
                  position: "absolute",
                  top: "-50%",
                  right: "-50%",
                  width: "200px",
                  height: "200px",
                  background: "radial-gradient(circle, rgba(255,212,0,0.1) 0%, transparent 70%)",
                  pointerEvents: "none"
                }} />

                {/* Rating with label */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", position: "relative", zIndex: 1 }}>
                  <div style={{ display: "flex", gap: "3px" }}>
                    {[...Array(t.rating)].map((_, j) => (
                      <svg key={j} width="18" height="18" fill="#FFD400" viewBox="0 0 20 20" style={{ filter: "drop-shadow(0 0 4px rgba(255,212,0,0.5))" }}>
                        <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32L2.27 6.69l5.34-.78L10 1z" />
                      </svg>
                    ))}
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    Verified Customer
                  </span>
                </div>

                {/* Quote text */}
                <p style={{
                  margin: "0 0 28px",
                  fontSize: "17px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.85)",
                  position: "relative",
                  zIndex: 1,
                  fontStyle: "italic"
                }}>
                  "{t.text}"
              </p>

                {/* Divider */}
                <div style={{
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(255,212,0,0.3), transparent)",
                  margin: "0 0 20px"
                }} />

                {/* Author info */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "16px",
                      background: "linear-gradient(135deg, #FFD400 0%, #FF9500 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      fontWeight: 900,
                      fontStyle: "italic",
                      color: "#15171C",
                      boxShadow: "0 4px 16px rgba(255,212,0,0.3)"
                    }}>
                      {t.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "16px", color: "#FFFFFF" }}>{t.name}</div>
                      <div style={{
                        fontSize: "13px",
                        color: "#FFD400",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "6px"
                      }}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="3" width="12" height="8" rx="1" />
                          <circle cx="4" cy="10" r="1.5" />
                          <circle cx="10" cy="10" r="1.5" />
                        </svg>
                        {t.car}
                      </div>
                    </div>
                  </div>

                  {/* Verified badge */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "6px 10px",
                    background: "rgba(255,212,0,0.15)",
                    borderRadius: "8px"
                  }}>
                    <svg width="14" height="14" fill="#FFD400" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#FFD400" }}>VERIFIED</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// APPOINTMENT SECTION
// ═══════════════════════════════════════════════════════════════

function AppointmentPreview() {
  const [ref, isVisible] = useInView();

  return (
    <section ref={ref} id="book" style={{ background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)", position: "relative", overflow: "hidden" }}>
      {/* Decorative pattern */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2315171C' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(64px, 8vw, 112px)",
        paddingBottom: "clamp(64px, 8vw, 112px)",
        display: "flex",
        flexWrap: "wrap",
        gap: "48px 80px",
        position: "relative"
      }}>
        <div className={`fade-in-left ${isVisible ? 'visible' : ''}`} style={{ flex: "1 1 380px", minWidth: 0 }}>
          <span className="eyebrow" style={{ background: "rgba(21,23,28,0.1)", borderColor: "rgba(21,23,28,0.2)" }}>04 — Contact</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(38px, 5vw, 68px)",
            lineHeight: 1.02,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.01em",
            textWrap: "balance"
          }}>
            Get your free appointment
          </h2>
          <p style={{ margin: "20px 0 32px", fontSize: "20px", lineHeight: 1.5, maxWidth: "26em" }}>
            Tell us what the car is doing. A photo or video helps. We'll call you back, free.
          </p>
          <p style={{ margin: 0, fontSize: "19px", fontWeight: 600 }}>Can't wait? 24-hour hotline</p>
          <a
            href="tel:+19175304482"
            style={{
              display: "inline-block",
              fontSize: "clamp(38px, 4.600vw, 62px)",
              lineHeight: 1.15,
              fontWeight: 900,
              fontStyle: "italic",
              textDecoration: "none",
              whiteSpace: "nowrap",
              color: "#15171C"
            }}
          >
            917.530.4482
          </a>
        </div>
        <div className={`fade-in-right ${isVisible ? 'visible' : ''}`} style={{
          flex: "1 1 460px",
          minWidth: 0,
          background: "#FFFFFF",
          padding: "clamp(24px, 3vw, 40px)",
          boxSizing: "border-box",
          borderRadius: "24px",
          boxShadow: "0 16px 48px rgba(0,0,0,0.12)"
        }}>
          <form style={{ display: "grid", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "18px" }}>
              <div>
                <label htmlFor="f-name" style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4A505C" }}>Name</label>
                <input
                  id="f-name"
                  name="name"
                  required
                  autoComplete="name"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "56px",
                    padding: "14px 16px",
                    border: "2px solid #E8EAED",
                    borderRadius: "12px",
                    background: "#F8F9FA",
                    color: "#15171C",
                    font: "500 17px Saira, sans-serif",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease"
                  }}
                />
              </div>
              <div>
                <label htmlFor="f-phone" style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4A505C" }}>Phone</label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "56px",
                    padding: "14px 16px",
                    border: "2px solid #E8EAED",
                    borderRadius: "12px",
                    background: "#F8F9FA",
                    color: "#15171C",
                    font: "500 17px Saira, sans-serif",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease"
                  }}
                />
              </div>
            </div>
            <div>
              <label htmlFor="f-make" style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4A505C" }}>Car make</label>
              <select
                id="f-make"
                name="make"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  minHeight: "56px",
                  padding: "14px 16px",
                  border: "2px solid #E8EAED",
                  borderRadius: "12px",
                  background: "#F8F9FA",
                  color: "#15171C",
                  font: "500 17px Saira, sans-serif",
                  cursor: "pointer"
                }}
              >
                <option value="BMW">BMW</option>
                <option value="Mercedes">Mercedes</option>
                <option value="Audi">Audi</option>
                <option value="Volvo">Volvo</option>
              </select>
            </div>
            <div>
              <label htmlFor="f-msg" style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4A505C" }}>What's going on with the car?</label>
              <textarea
                id="f-msg"
                name="msg"
                rows="4"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  minHeight: "54px",
                  padding: "14px 16px",
                  border: "2px solid #E8EAED",
                  borderRadius: "12px",
                  background: "#F8F9FA",
                  color: "#15171C",
                  font: "500 17px Saira, sans-serif",
                  resize: "vertical",
                  display: "block"
                }}
              />
            </div>
            <div>
              <label htmlFor="f-file" style={{ display: "block", marginBottom: "8px", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#4A505C" }}>Photo or video</label>
              <input
                id="f-file"
                name="file"
                type="file"
                accept="image/*,video/*"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  minHeight: "56px",
                  padding: "14px 16px",
                  border: "2px solid #E8EAED",
                  borderRadius: "12px",
                  background: "#F8F9FA",
                  color: "#15171C",
                  font: "500 17px Saira, sans-serif",
                  cursor: "pointer"
                }}
              />
            </div>
            <button
              type="submit"
              className="b btn-shimmer"
              style={{
                minHeight: "60px",
                border: 0,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #15171C 0%, #2A2D35 100%)",
                color: "#FFFFFF",
                font: "italic 800 19px Saira, sans-serif",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(21,23,28,0.3)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
            >
              Request free appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// VISIT/LOCATION SECTION
// ═══════════════════════════════════════════════════════════════

function VisitPreview() {
  const [ref, isVisible] = useInView();

  return (
    <section ref={ref} style={{ background: "#F2F4F6" }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(64px, 8vw, 112px)",
        paddingBottom: "clamp(64px, 8vw, 112px)",
        display: "flex",
        flexWrap: "wrap",
        gap: "48px 96px"
      }}>
        <div className={`fade-in-left ${isVisible ? 'visible' : ''}`} style={{ flex: "999 1 460px" }}>
          <span className="eyebrow">05 — Location</span>
          <h2 style={{
            margin: "16px 0 0",
            fontSize: "clamp(38px, 5vw, 68px)",
            lineHeight: 1.02,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: "-0.01em",
            textWrap: "balance"
          }}>
            59 Remington Blvd, Suite B
          </h2>
          <p style={{ margin: "14px 0 28px", fontSize: "24px", lineHeight: 1.4 }}>Ronkonkoma, NY 11779</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=59+Remington+Blvd+Ste+B+Ronkonkoma+NY+11779"
              className="b btn-shimmer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "56px",
                padding: "0 30px",
                background: "#15171C",
                color: "#FFFFFF",
                fontSize: "19px",
                fontWeight: 800,
                fontStyle: "italic",
                textDecoration: "none",
                whiteSpace: "nowrap",
                borderRadius: "12px"
              }}
            >
              Get directions
            </a>
          </div>
        </div>
        <div className={`fade-in-right ${isVisible ? 'visible' : ''}`} style={{ flex: "1 1 360px" }}>
          <h2 style={{ margin: "0 0 16px", fontSize: "30px", lineHeight: 1.2, fontWeight: 800 }}>Hours</h2>
          <div style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)"
          }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "17px", lineHeight: 1.3 }}>
              <tbody>
                {[
                  { day: "Weekdays", hours: "8:00 AM – 8:00 PM" },
                  { day: "Saturday", hours: "8:00 AM – 8:00 PM" },
                  { day: "Sunday", hours: "8:00 AM – 8:00 PM" },
                  { day: "Emergency", hours: "24 hours, 7 days", highlight: true }
                ].map((row, i) => (
                  <tr key={i}>
                    <th scope="row" style={{
                      padding: "14px 0",
                      textAlign: "left",
                      fontWeight: 600,
                      borderBottom: i < 3 ? "1px solid #E8EAED" : "none",
                      color: row.highlight ? "#FFD400" : "#15171C"
                    }}>
                      {row.day}
                    </th>
                    <td style={{
                      padding: "14px 0",
                      textAlign: "right",
                      borderBottom: i < 3 ? "1px solid #E8EAED" : "none",
                      fontWeight: row.highlight ? 700 : 400,
                      color: row.highlight ? "#15171C" : "#4A505C"
                    }}>
                      {row.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <HowItWorks />
      <InspectionPreview />
      <DiagnosticPreview />
      <UpgradesPreview />
      <Testimonials />
      <AppointmentPreview />
      <VisitPreview />
    </>
  );
}
