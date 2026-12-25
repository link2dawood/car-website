import { Link } from "react-router-dom";

export default function PageHero({ title, subtitle, showCTA = true, accent = "yellow" }) {
  return (
    <section style={{
      background: "#F2F4F6",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "-20%",
        right: "-5%",
        width: "clamp(300px, 50vw, 600px)",
        height: "clamp(300px, 50vw, 600px)",
        background: "linear-gradient(135deg, #FFD400 0%, #FFE566 100%)",
        clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        opacity: 0.15,
        transform: "rotate(15deg)"
      }} />
      <div style={{
        position: "absolute",
        bottom: "-30%",
        left: "-10%",
        width: "clamp(200px, 30vw, 400px)",
        height: "clamp(200px, 30vw, 400px)",
        background: "#15171C",
        clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        opacity: 0.05,
        transform: "rotate(-10deg)"
      }} />

      {/* Yellow accent bar */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "clamp(6px, 0.5vw, 10px)",
        background: "#FFD400"
      }} />

      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: "clamp(48px, 6vw, 80px)",
        paddingBottom: "clamp(48px, 6vw, 80px)",
        position: "relative",
        zIndex: 1
      }}>
        {/* Breadcrumb */}
        <nav style={{ marginBottom: "20px" }}>
          <Link
            to="/"
            style={{
              fontSize: "15px",
              color: "#4A505C",
              textDecoration: "none",
              fontWeight: 600
            }}
          >
            Home
          </Link>
          <span style={{ margin: "0 10px", color: "#D5DAE1" }}>/</span>
          <span style={{ fontSize: "15px", color: "#15171C", fontWeight: 600 }}>
            {title.split(' ')[0]}
          </span>
        </nav>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "24px 48px"
        }}>
          <div style={{ flex: "1 1 500px" }}>
            <h1 style={{
              margin: 0,
              fontSize: "clamp(36px, 6vw, 72px)",
              lineHeight: 1.05,
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: "-0.02em",
              color: "#15171C"
            }}>
              {title}
            </h1>
            {subtitle && (
              <p style={{
                margin: "20px 0 0",
                fontSize: "19px",
                lineHeight: 1.6,
                color: "#4A505C",
                maxWidth: "540px"
              }}>
                {subtitle}
              </p>
            )}
            {showCTA && (
              <Link
                to="/contact"
                className="b"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "56px",
                  padding: "0 30px",
                  marginTop: "28px",
                  background: "#FFD400",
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
            )}
          </div>

          {/* Stats/Trust indicators */}
          <div style={{
            flex: "0 1 320px",
            display: "flex",
            gap: "24px"
          }}>
            <div style={{ textAlign: "center" }}>
              <span style={{
                display: "block",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                fontStyle: "italic",
                color: "#FFD400",
                lineHeight: 1
              }}>
                10+
              </span>
              <span style={{ fontSize: "14px", color: "#4A505C", fontWeight: 600 }}>
                Years Experience
              </span>
            </div>
            <div style={{ width: "2px", background: "#D5DAE1" }} />
            <div style={{ textAlign: "center" }}>
              <span style={{
                display: "block",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                fontStyle: "italic",
                color: "#FFD400",
                lineHeight: 1
              }}>
                4
              </span>
              <span style={{ fontSize: "14px", color: "#4A505C", fontWeight: 600 }}>
                Luxury Brands
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{
        height: "4px",
        background: "linear-gradient(90deg, #FFD400 0%, #FFD400 30%, transparent 100%)"
      }} />
    </section>
  );
}
