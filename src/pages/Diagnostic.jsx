import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function Diagnostic() {
  const scanSystems = [
    { name: "Engine", desc: "Check engine codes, misfires, timing issues, and performance problems" },
    { name: "Brakes", desc: "ABS codes, brake wear sensors, and electronic parking brake faults" },
    { name: "Transmission", desc: "Shift solenoid codes, torque converter issues, and gear ratio errors" },
    { name: "Exhaust", desc: "Catalytic converter efficiency, O2 sensor readings, and emissions codes" },
    { name: "Fuel Injection", desc: "Injector balance, fuel pressure, and mixture adaptation values" },
    { name: "Coolant", desc: "Temperature sensor readings, thermostat operation, and cooling fan codes" },
    { name: "Air Flow", desc: "MAF sensor data, intake manifold pressure, and throttle position" },
    { name: "Sensors", desc: "All vehicle sensors including wheel speed, steering angle, and more" }
  ];

  const brands = [
    { name: "BMW", tools: "ISTA, Rheingold" },
    { name: "Mercedes", tools: "Star Diagnostic, Xentry" },
    { name: "Audi", tools: "VCDS, ODIS" },
    { name: "Volvo", tools: "VIDA, DiCE" }
  ];

  return (
    <>
      <PageHero
        title="Diagnostic Services"
        subtitle="Your car stores a code when something goes wrong. We test almost every major component and read those codes back, so the repair starts from the fault — not from a guess."
      />

      {/* What We Scan */}
      <section style={{ background: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{
              margin: 0,
              fontSize: "clamp(32px, 4vw, 52px)",
              lineHeight: 1.1,
              fontWeight: 900,
              fontStyle: "italic"
            }}>
              What We Scan
            </h2>
            <p style={{ margin: "20px auto 0", fontSize: "19px", lineHeight: 1.6, color: "#4A505C", maxWidth: "700px" }}>
              Our diagnostic equipment connects directly to your car's computer systems. We read fault codes from every major module — not just the engine.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px"
          }}>
            {scanSystems.map((system, i) => (
              <div key={i} style={{
                background: "#FFFFFF",
                padding: "28px",
                borderRadius: "16px",
                borderLeft: "4px solid #FFD400",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}>
                <h3 style={{
                  margin: "0 0 12px",
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "#15171C",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "32px",
                    height: "32px",
                    background: "linear-gradient(135deg, #FFD400 0%, #FFE566 100%)",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: 800
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {system.name}
                </h3>
                <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "#4A505C" }}>
                  {system.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand-Specific Tools */}
      <section style={{ background: "#F2F4F6" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)"
        }}>
          <h2 style={{
            margin: "0 0 20px",
            fontSize: "clamp(32px, 4vw, 52px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic"
          }}>
            Factory-Level Diagnostics
          </h2>
          <p style={{ margin: "0 0 48px", fontSize: "19px", lineHeight: 1.6, color: "#4A505C", maxWidth: "700px" }}>
            We use the same diagnostic software that dealers use. No generic OBD readers — we access every module in your vehicle.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "32px"
          }}>
            {brands.map((brand, i) => (
              <div key={i} style={{
                background: "#FFFFFF",
                padding: "32px",
                textAlign: "center",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
              }}>
                <h3 style={{
                  margin: 0,
                  fontSize: "clamp(36px, 4vw, 48px)",
                  fontWeight: 900,
                  fontStyle: "italic"
                }}>
                  {brand.name}
                </h3>
                <p style={{ margin: "12px 0 0", fontSize: "16px", color: "#4A505C" }}>
                  {brand.tools}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section style={{ background: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)"
        }}>
          <h2 style={{
            margin: "0 0 40px",
            fontSize: "clamp(32px, 4vw, 52px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic"
          }}>
            When to Get a Diagnostic
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px"
          }}>
            {[
              "Check engine light is on",
              "ABS or traction control warning",
              "Transmission warning light",
              "Car won't start or struggles to start",
              "Rough idle or stalling",
              "Poor fuel economy",
              "Loss of power or acceleration",
              "Strange noises or vibrations"
            ].map((warning, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "20px",
                background: "#F2F4F6",
                borderLeft: "4px solid #FFD400"
              }}>
                <svg width="24" height="24" aria-hidden="true" style={{ flex: "none" }}>
                  <circle cx="12" cy="12" r="12" fill="#FFD400" />
                  <path d="M12 7v6M12 16v1" stroke="#15171C" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span style={{ fontSize: "18px", fontWeight: 600 }}>{warning}</span>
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
            Free Diagnosis
          </h2>
          <p style={{ margin: "20px auto", fontSize: "21px", lineHeight: 1.5, maxWidth: "600px" }}>
            Don't guess what's wrong with your car. Let us read the codes and tell you exactly what needs fixing.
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
            Book free diagnosis
          </Link>
        </div>
      </section>
    </>
  );
}
