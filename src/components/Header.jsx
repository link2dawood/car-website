import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Header background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/inspection", label: "Inspection" },
    { to: "/diagnostic", label: "Diagnostic" },
    { to: "/upgrades", label: "Upgrades" },
    { to: "/contact", label: "Visit us" }
  ];

  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      background: isScrolled ? "rgba(242, 244, 246, 0.95)" : "transparent",
      backdropFilter: isScrolled ? "blur(20px)" : "none",
      WebkitBackdropFilter: isScrolled ? "blur(20px)" : "none",
      borderBottom: isScrolled ? "1px solid rgba(0,0,0,0.05)" : "1px solid transparent",
      transition: "all 0.3s ease"
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        paddingLeft: "clamp(20px, 5vw, 64px)",
        paddingRight: "clamp(20px, 5vw, 64px)",
        paddingTop: isScrolled ? "12px" : "18px",
        paddingBottom: isScrolled ? "12px" : "18px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "14px 32px",
        transition: "padding 0.3s ease"
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: "block", position: "relative", zIndex: 1001 }}>
          <img
            src="/assets/bd97ddbe-b780-4618-a6db-64114a9bbb7e.svg"
            alt="BMW Shack"
            style={{
              display: "block",
              width: isScrolled ? "clamp(110px, 10vw, 140px)" : "clamp(128px, 12vw, 172px)",
              height: "auto",
              transition: "width 0.3s ease"
            }}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav" aria-label="Main" style={{ display: "flex", gap: "36px", fontSize: "17px", fontWeight: 600 }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              className="n link-underline"
              to={link.to}
              style={{
                position: "relative",
                color: location.pathname === link.to ? "#FFD400" : "#15171C"
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Phone CTA */}
        <a
          href="tel:+19175304482"
          className="btn-shimmer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            minHeight: "48px",
            padding: "0 clamp(16px, 1.500vw, 22px)",
            background: "linear-gradient(135deg, #15171C 0%, #2A2D35 100%)",
            color: "#FFFFFF",
            fontSize: "clamp(16px, 1.300vw, 18px)",
            fontWeight: 800,
            fontStyle: "italic",
            textDecoration: "none",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(21,23,28,0.2)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.8 }}>
            <path d="M17 13v2.5a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 012 3.5 1.5 1.5 0 013.5 2H6l1.5 3.5-2 1.5a10 10 0 005 5l1.5-2L15.5 11.5z" />
          </svg>
          917.530.4482
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          style={{
            display: "none",
            width: "48px",
            height: "48px",
            padding: 0,
            border: "none",
            borderRadius: "10px",
            background: isMobileMenuOpen ? "#15171C" : "transparent",
            cursor: "pointer",
            position: "relative",
            zIndex: 1001
          }}
          className="mobile-menu-btn"
        >
          <span style={{
            display: "block",
            width: "24px",
            height: "2px",
            background: isMobileMenuOpen ? "#FFD400" : "#15171C",
            margin: "0 auto",
            transition: "all 0.3s ease",
            transform: isMobileMenuOpen ? "rotate(45deg) translate(4px, 4px)" : "none"
          }} />
          <span style={{
            display: "block",
            width: "24px",
            height: "2px",
            background: isMobileMenuOpen ? "#FFD400" : "#15171C",
            margin: "6px auto",
            transition: "all 0.3s ease",
            opacity: isMobileMenuOpen ? 0 : 1
          }} />
          <span style={{
            display: "block",
            width: "24px",
            height: "2px",
            background: isMobileMenuOpen ? "#FFD400" : "#15171C",
            margin: "0 auto",
            transition: "all 0.3s ease",
            transform: isMobileMenuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none"
          }} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(21, 23, 28, 0.98)",
          zIndex: 999,
          display: isMobileMenuOpen ? "flex" : "none",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          padding: "100px 32px 32px"
        }}
        className="nav-mobile-enter"
      >
        {navLinks.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              fontSize: "clamp(32px, 8vw, 48px)",
              fontWeight: 900,
              fontStyle: "italic",
              color: location.pathname === link.to ? "#FFD400" : "#FFFFFF",
              textDecoration: "none",
              opacity: 0,
              animation: isMobileMenuOpen ? `fadeInUp 0.4s ease ${i * 0.1}s forwards` : "none"
            }}
          >
            {link.label}
          </Link>
        ))}
        <a
          href="tel:+19175304482"
          style={{
            marginTop: "24px",
            padding: "16px 32px",
            background: "linear-gradient(135deg, #FFD400 0%, #FFB800 100%)",
            color: "#15171C",
            fontSize: "24px",
            fontWeight: 800,
            fontStyle: "italic",
            textDecoration: "none",
            borderRadius: "12px",
            opacity: 0,
            animation: isMobileMenuOpen ? `fadeInUp 0.4s ease ${navLinks.length * 0.1}s forwards` : "none"
          }}
        >
          Call Now
        </a>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .mobile-menu-btn {
            display: grid !important;
            place-items: center;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}
