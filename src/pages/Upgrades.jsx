import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function Upgrades() {
  const upgrades = [
    {
      title: "Engine Tune-Up",
      desc: "Optimize your engine's performance with fresh spark plugs, filters, and fluid changes. The foundation of more power.",
      benefits: ["Improved throttle response", "Better fuel economy", "Smoother idle"]
    },
    {
      title: "Turbo Kit or Supercharger",
      desc: "Forced induction is the fastest way to serious horsepower. We install and tune turbo kits and supercharger systems.",
      benefits: ["Significant HP gains", "Professional tuning included", "Reliable daily driver setups"]
    },
    {
      title: "Cold-Air Intake",
      desc: "Cooler air means denser air, and denser air means more power. A simple upgrade with noticeable gains.",
      benefits: ["5-15 HP increase", "Better engine sound", "Improved airflow"]
    },
    {
      title: "Aftermarket Exhaust",
      desc: "Free up horsepower and get the sound you want. From cat-back systems to full headers.",
      benefits: ["Power gains", "Aggressive sound", "Weight reduction"]
    },
    {
      title: "Engine Tuner / ECU Remap",
      desc: "Unlock hidden performance in your car's computer. We use dyno-tested tunes from trusted providers.",
      benefits: ["20-50+ HP gains", "Improved torque curve", "Custom tuning available"]
    },
    {
      title: "Performance Brakes",
      desc: "More power needs better stopping. Upgraded pads, rotors, and big brake kits available.",
      benefits: ["Better stopping power", "Fade resistance", "Track-ready options"]
    }
  ];

  return (
    <>
      <PageHero
        title="Performance Upgrades"
        subtitle="Same car, more go. We install performance parts and tune European cars for more power, better sound, and improved driving experience."
      />

      {/* Hero Image */}
      <section style={{
        background: "linear-gradient(180deg, #F2F4F6 0%, #E8EAED 100%)",
        overflow: "hidden",
        position: "relative"
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          position: "relative",
          paddingTop: "20px"
        }}>
          <svg aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "auto", overflow: "visible" }} viewBox="0 0 1280 400" preserveAspectRatio="xMidYMid slice">
            <path d="M595 -70L1120 262V400L595 72L70 400V262Z" fill="#FFD400" fillOpacity="0.2" />
          </svg>
          <img
            src="/assets/46c8afcb-008e-4805-adf0-bb2d305dc01d.webp"
            alt="Yellow performance coupe with racing stripes"
            style={{ position: "relative", display: "block", width: "100%", maxWidth: "900px", margin: "0 auto", height: "auto" }}
          />
        </div>
      </section>

      {/* Upgrades List */}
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
              Available Upgrades
            </h2>
            <p style={{ margin: "20px auto 0", fontSize: "19px", lineHeight: 1.6, color: "#4A505C", maxWidth: "700px" }}>
              Whether you want a little more punch or serious track power, we can help. All installs come with our workmanship guarantee.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "32px"
          }}>
            {upgrades.map((upgrade, i) => (
              <div key={i} style={{
                background: "#F2F4F6",
                padding: "32px",
                borderTop: "6px solid #FFD400"
              }}>
                <h3 style={{
                  margin: "0 0 16px",
                  fontSize: "28px",
                  fontWeight: 800,
                  fontStyle: "italic"
                }}>
                  {upgrade.title}
                </h3>
                <p style={{ margin: "0 0 20px", fontSize: "17px", lineHeight: 1.6, color: "#4A505C" }}>
                  {upgrade.desc}
                </p>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {upgrade.benefits.map((benefit, j) => (
                    <li key={j} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "8px 0",
                      fontSize: "16px",
                      fontWeight: 600
                    }}>
                      <svg width="20" height="20" aria-hidden="true" style={{ flex: "none" }}>
                        <rect width="20" height="20" fill="#FFD400" />
                        <path d="M5 10L8 13L15 6" fill="none" stroke="#15171C" strokeWidth="2" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands We Upgrade */}
      <section style={{
        background: "linear-gradient(135deg, #FAFBFC 0%, #F2F4F6 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative element */}
        <div style={{
          position: "absolute",
          top: "-50%",
          left: "-10%",
          width: "400px",
          height: "400px",
          background: "linear-gradient(135deg, #FFD400 0%, #FFE566 100%)",
          borderRadius: "50%",
          opacity: 0.08
        }} />
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(56px, 7vw, 96px)",
          paddingBottom: "clamp(56px, 7vw, 96px)",
          position: "relative",
          zIndex: 1
        }}>
          <h2 style={{ margin: "0 0 32px", fontSize: "30px", lineHeight: 1.2, fontWeight: 800, color: "#15171C" }}>
            Brands We Upgrade
          </h2>
          <div className="mkw" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px 48px" }}>
            {["BMW", "Mercedes", "Audi", "Volvo"].map((brand) => (
              <span
                key={brand}
                style={{
                  fontSize: "clamp(42px, 6vw, 80px)",
                  lineHeight: 1.1,
                  fontWeight: 900,
                  fontStyle: "italic",
                  letterSpacing: "-0.02em",
                  color: "#15171C",
                  textShadow: "3px 3px 0 #FFD400"
                }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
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
            margin: "0 0 48px",
            fontSize: "clamp(32px, 4vw, 52px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic"
          }}>
            How It Works
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "32px"
          }}>
            {[
              { step: "01", title: "Consultation", desc: "Tell us what you want from your car. We'll recommend the right upgrades for your goals and budget." },
              { step: "02", title: "Parts Sourcing", desc: "We source quality parts from trusted brands. No cheap knockoffs — only parts we'd put on our own cars." },
              { step: "03", title: "Installation", desc: "Professional installation by technicians who specialize in European performance vehicles." },
              { step: "04", title: "Testing & Tuning", desc: "Every upgrade is tested to ensure it works perfectly. ECU tunes are verified on our equipment." }
            ].map((item, i) => (
              <div key={i}>
                <span style={{
                  display: "block",
                  fontSize: "48px",
                  fontWeight: 900,
                  fontStyle: "italic",
                  color: "#FFD400",
                  lineHeight: 1
                }}>
                  {item.step}
                </span>
                <h3 style={{ margin: "16px 0 12px", fontSize: "24px", fontWeight: 800 }}>
                  {item.title}
                </h3>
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
            Ready for more power?
          </h2>
          <p style={{ margin: "20px auto", fontSize: "21px", lineHeight: 1.5, maxWidth: "600px" }}>
            Tell us what you're looking for and we'll put together a plan to make it happen.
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
            Get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
