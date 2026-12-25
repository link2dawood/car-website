import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(180deg, #15171C 0%, #1E2027 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative gradient */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, #FFD400, transparent)"
      }} />
      <div style={{
        position: "absolute",
        bottom: "-50%",
        right: "-20%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(255,212,0,0.05) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "64px",
        paddingBottom: "48px",
        position: "relative"
      }}>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "40px 64px"
        }}>
          {/* Logo & tagline */}
          <div style={{ flex: "1 1 280px" }}>
            <img
              src="/assets/bd97ddbe-b780-4618-a6db-64114a9bbb7e.svg"
              alt="BMW Shack"
              style={{ display: "block", width: "180px", height: "auto", marginBottom: "16px", filter: "brightness(0) invert(1)" }}
            />
            <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "rgba(255,255,255,0.6)", maxWidth: "280px" }}>
              Independent European auto repair in Ronkonkoma, Long Island. Over 10 years of quality service.
            </p>
          </div>

          {/* Navigation */}
          <div style={{ flex: "0 1 auto" }}>
            <h4 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 700, color: "#FFD400", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Services
            </h4>
            <nav
              aria-label="Footer"
              style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", fontWeight: 500 }}
            >
              <Link className="link-underline" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", transition: "color 0.2s ease" }} to="/inspection">Inspection</Link>
              <Link className="link-underline" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", transition: "color 0.2s ease" }} to="/diagnostic">Diagnostic</Link>
              <Link className="link-underline" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", transition: "color 0.2s ease" }} to="/upgrades">Upgrades</Link>
              <Link className="link-underline" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", transition: "color 0.2s ease" }} to="/contact">Contact</Link>
            </nav>
          </div>

          {/* Contact */}
          <div style={{ flex: "0 1 auto" }}>
            <h4 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 700, color: "#FFD400", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px" }}>
              <a
                href="tel:+19175304482"
                style={{ color: "#FFFFFF", textDecoration: "none", fontWeight: 600, display: "flex", alignItems: "center", gap: "10px", transition: "color 0.2s ease" }}
              >
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", background: "rgba(255,212,0,0.15)", borderRadius: "8px" }}>
                  <svg width="16" height="16" fill="none" stroke="#FFD400" strokeWidth="2">
                    <path d="M14 11v2a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1h2l1 3-1.5 1a8 8 0 004 4l1-1.5 3 1z" />
                  </svg>
                </span>
                917.530.4482
              </a>
              <a
                href="mailto:bmwshack@gmail.com"
                style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", display: "flex", alignItems: "center", gap: "10px", transition: "color 0.2s ease" }}
              >
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", background: "rgba(255,212,0,0.15)", borderRadius: "8px" }}>
                  <svg width="16" height="16" fill="none" stroke="#FFD400" strokeWidth="2">
                    <rect x="2" y="3" width="12" height="9" rx="1" />
                    <path d="M2 4l6 4 6-4" />
                  </svg>
                </span>
                bmwshack@gmail.com
              </a>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "32px", height: "32px", background: "rgba(255,212,0,0.15)", borderRadius: "8px" }}>
                  <svg width="16" height="16" fill="none" stroke="#FFD400" strokeWidth="2">
                    <circle cx="8" cy="7" r="2.5" />
                    <path d="M8 1a6 6 0 016 6c0 4-6 8-6 8S2 11 2 7a6 6 0 016-6z" />
                  </svg>
                </span>
                Ronkonkoma, NY
              </p>
            </div>
          </div>

          {/* CTA */}
          <div style={{ flex: "0 1 auto" }}>
            <h4 style={{ margin: "0 0 16px", fontSize: "13px", fontWeight: 700, color: "#FFD400", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Get Started
            </h4>
            <Link
              to="/contact"
              className="btn-shimmer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "48px",
                padding: "0 24px",
                background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
                color: "#15171C",
                fontSize: "16px",
                fontWeight: 700,
                fontStyle: "italic",
                textDecoration: "none",
                borderRadius: "10px",
                boxShadow: "0 4px 20px rgba(255,212,0,0.3)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
            >
              Free Appointment
            </Link>
            <p style={{ margin: "14px 0 0", fontSize: "14px", color: "rgba(255,255,255,0.5)" }}>
              24/7 Emergency: <strong style={{ color: "#FFFFFF" }}>917.530.4482</strong>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: "56px",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px"
        }}>
          <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>
            © 2026 BMW Shack. Independent repair shop, not affiliated with BMW AG.
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            {["BMW", "Mercedes", "Audi", "Volvo"].map((brand) => (
              <span
                key={brand}
                style={{
                  padding: "6px 14px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.6)"
                }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
