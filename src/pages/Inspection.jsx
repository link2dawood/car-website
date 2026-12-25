import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function Inspection() {
  const inspectionItems = [
    {
      title: "Engine Hoses",
      desc: "Visual inspection for cracks, wear, and potential leaks. We check all coolant and vacuum hoses for deterioration.",
      icon: "🔧"
    },
    {
      title: "Pulleys and Belts",
      desc: "Serpentine belts, timing belts, and all pulleys checked for wear, cracking, and proper tension.",
      icon: "⚙️"
    },
    {
      title: "Engine Oil Leaks",
      desc: "Complete underside inspection for oil leaks from gaskets, seals, and the oil pan.",
      icon: "🛢️"
    },
    {
      title: "Transmission Fluid Leaks",
      desc: "Check for transmission pan leaks, seal issues, and fluid condition assessment.",
      icon: "🔄"
    },
    {
      title: "Wheel Bearing Wear",
      desc: "Test for play, noise, and wear in all wheel bearings. Early detection prevents costly repairs.",
      icon: "🛞"
    },
    {
      title: "Brake Pads and Lines",
      desc: "Measure brake pad thickness, inspect rotors, and check brake lines for wear or damage. This check is free.",
      icon: "🛑"
    }
  ];

  return (
    <>
      <PageHero
        title="Inspection Services"
        subtitle="We go over the underside of the engine by eye and check the parts that wear. Visual inspection catches problems before they become expensive repairs."
      />

      {/* Main Content */}
      <section style={{ background: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)"
        }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "48px 72px",
            marginBottom: "80px"
          }}>
            <div style={{ flex: "1 1 380px", minWidth: 0 }}>
              <img
                src="/assets/2408c6eb-ec8b-46a5-b657-b04233ef8334.svg"
                alt="Drilled brake disc with a yellow caliper"
                style={{ display: "block", width: "100%", maxWidth: "520px", height: "auto" }}
              />
            </div>
            <div style={{ flex: "1 1 440px", minWidth: 0 }}>
              <h2 style={{
                margin: 0,
                fontSize: "clamp(32px, 4vw, 52px)",
                lineHeight: 1.1,
                fontWeight: 900,
                fontStyle: "italic"
              }}>
                We look where you can't
              </h2>
              <p style={{ margin: "20px 0", fontSize: "19px", lineHeight: 1.6, color: "#4A505C" }}>
                European cars are engineered for performance, but that means more complexity under the hood. Our technicians know exactly where to look for the early warning signs that something needs attention.
              </p>
              <p style={{ margin: "20px 0", fontSize: "19px", lineHeight: 1.6, color: "#4A505C" }}>
                A thorough inspection now can save you thousands in emergency repairs later. We specialize in BMW, Mercedes, Audi, and Volvo — the cars that demand expert attention.
              </p>
            </div>
          </div>

          <h2 style={{
            margin: "0 0 40px",
            fontSize: "clamp(28px, 3.5vw, 42px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic"
          }}>
            What We Inspect
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "32px"
          }}>
            {inspectionItems.map((item, i) => (
              <div key={i} style={{
                background: "#F2F4F6",
                padding: "32px",
                borderLeft: "6px solid #FFD400"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                  <svg width="32" height="32" aria-hidden="true" style={{ flex: "none" }}>
                    <rect width="32" height="32" fill="#FFD400" />
                    <path d="M8 16L14 22L24 10" fill="none" stroke="#15171C" strokeWidth="3" />
                  </svg>
                  <h3 style={{ margin: 0, fontSize: "24px", fontWeight: 800 }}>{item.title}</h3>
                </div>
                <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: "#4A505C" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: "#FFD400" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(48px, 6vw, 80px)",
          paddingBottom: "clamp(48px, 6vw, 80px)",
          textAlign: "center"
        }}>
          <h2 style={{
            margin: 0,
            fontSize: "clamp(32px, 4vw, 52px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic"
          }}>
            Free brake check included
          </h2>
          <p style={{ margin: "20px auto", fontSize: "21px", lineHeight: 1.5, maxWidth: "600px" }}>
            Book your inspection today and we'll check your brakes for free. No obligation, no pressure.
          </p>
          <Link
            to="/contact"
            className="b"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "60px",
              padding: "0 36px",
              background: "#15171C",
              color: "#FFFFFF",
              fontSize: "21px",
              fontWeight: 800,
              fontStyle: "italic",
              textDecoration: "none",
              clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
            }}
          >
            Schedule free inspection
          </Link>
        </div>
      </section>
    </>
  );
}
