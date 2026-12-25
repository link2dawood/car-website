export default function Contact() {
  return (
    <>
      {/* Compact Hero for Contact */}
      <section style={{
        background: "linear-gradient(135deg, #15171C 0%, #2A2E37 100%)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative diamond */}
        <div style={{
          position: "absolute",
          top: "-50%",
          right: "10%",
          width: "400px",
          height: "400px",
          background: "#FFD400",
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          opacity: 0.1
        }} />

        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(40px, 5vw, 60px)",
          paddingBottom: "clamp(40px, 5vw, 60px)",
          position: "relative",
          zIndex: 1
        }}>
          <h1 style={{
            margin: 0,
            fontSize: "clamp(32px, 5vw, 56px)",
            lineHeight: 1.1,
            fontWeight: 900,
            fontStyle: "italic",
            color: "#FFFFFF"
          }}>
            Visit Us <span style={{ color: "#FFD400" }}>&amp; Book</span>
          </h1>
          <p style={{
            margin: "12px 0 0",
            fontSize: "18px",
            color: "#D5DAE1",
            maxWidth: "500px"
          }}>
            Stop by for a free estimate or book an appointment online. We're here 7 days a week.
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section style={{ background: "#FFD400" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px 80px"
        }}>
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <h2 style={{
              margin: 0,
              fontSize: "clamp(38px, 5vw, 68px)",
              lineHeight: 1.02,
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: "-0.01em"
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
          <div style={{
            flex: "1 1 460px",
            minWidth: 0,
            background: "#FFFFFF",
            padding: "clamp(22px, 3vw, 40px)",
            boxSizing: "border-box"
          }}>
            <form style={{ display: "grid", gap: "18px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "18px" }}>
                <div>
                  <label htmlFor="f-name" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Name</label>
                  <input
                    id="f-name"
                    name="name"
                    required
                    autoComplete="name"
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      minHeight: "54px",
                      padding: "12px 14px",
                      border: "2px solid #15171C",
                      borderRadius: 0,
                      background: "#FFFFFF",
                      color: "#15171C",
                      font: "400 18px Saira, sans-serif"
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="f-phone" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Phone</label>
                  <input
                    id="f-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      minHeight: "54px",
                      padding: "12px 14px",
                      border: "2px solid #15171C",
                      borderRadius: 0,
                      background: "#FFFFFF",
                      color: "#15171C",
                      font: "400 18px Saira, sans-serif"
                    }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="f-email" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Email</label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "12px 14px",
                    border: "2px solid #15171C",
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#15171C",
                    font: "400 18px Saira, sans-serif"
                  }}
                />
              </div>
              <div>
                <label htmlFor="f-make" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Car make</label>
                <select
                  id="f-make"
                  name="make"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "12px 14px",
                    border: "2px solid #15171C",
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#15171C",
                    font: "400 18px Saira, sans-serif"
                  }}
                >
                  <option value="BMW">BMW</option>
                  <option value="Mercedes">Mercedes</option>
                  <option value="Audi">Audi</option>
                  <option value="Volvo">Volvo</option>
                </select>
              </div>
              <div>
                <label htmlFor="f-service" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Service needed</label>
                <select
                  id="f-service"
                  name="service"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "12px 14px",
                    border: "2px solid #15171C",
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#15171C",
                    font: "400 18px Saira, sans-serif"
                  }}
                >
                  <option value="">Select a service...</option>
                  <option value="inspection">Inspection</option>
                  <option value="diagnostic">Diagnostic</option>
                  <option value="repair">Repair</option>
                  <option value="upgrades">Performance Upgrades</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="f-msg" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>What's going on with the car?</label>
                <textarea
                  id="f-msg"
                  name="msg"
                  rows="4"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "12px 14px",
                    border: "2px solid #15171C",
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#15171C",
                    font: "400 18px Saira, sans-serif",
                    resize: "vertical",
                    display: "block"
                  }}
                />
              </div>
              <div>
                <label htmlFor="f-file" style={{ display: "block", marginBottom: "6px", fontSize: "17px", fontWeight: 600 }}>Photo or video</label>
                <input
                  id="f-file"
                  name="file"
                  type="file"
                  accept="image/*,video/*"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "12px 14px",
                    border: "2px solid #15171C",
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#15171C",
                    font: "400 18px Saira, sans-serif"
                  }}
                />
              </div>
              <button
                type="submit"
                className="b"
                style={{
                  minHeight: "60px",
                  border: 0,
                  background: "#15171C",
                  color: "#FFFFFF",
                  font: "italic 800 21px Saira, sans-serif",
                  cursor: "pointer",
                  clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
                }}
              >
                Request free appointment
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section style={{ background: "#F2F4F6" }}>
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
          <div style={{ flex: "999 1 460px" }}>
            <h2 style={{
              margin: 0,
              fontSize: "clamp(38px, 5vw, 68px)",
              lineHeight: 1.02,
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: "-0.01em"
            }}>
              59 Remington Blvd, Suite B
            </h2>
            <p style={{ margin: "14px 0 28px", fontSize: "24px", lineHeight: 1.4 }}>Ronkonkoma, NY 11779</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=59+Remington+Blvd+Ste+B+Ronkonkoma+NY+11779"
                target="_blank"
                rel="noopener noreferrer"
                className="b"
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
                Get directions
              </a>
            </div>

            {/* Map placeholder */}
            <div style={{
              marginTop: "32px",
              background: "#D5DAE1",
              height: "300px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <iframe
                title="BMW Shack Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.123456789!2d-73.123456!3d40.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s59+Remington+Blvd+Ronkonkoma+NY!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div style={{ flex: "1 1 360px" }}>
            <h2 style={{ margin: "0 0 10px", fontSize: "30px", lineHeight: 1.2, fontWeight: 800 }}>Hours</h2>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "19px", lineHeight: 1.3 }}>
              <tbody>
                {[
                  { day: "Weekdays", hours: "8:00 AM – 8:00 PM" },
                  { day: "Saturday", hours: "8:00 AM – 8:00 PM" },
                  { day: "Sunday", hours: "8:00 AM – 8:00 PM" },
                  { day: "Emergency", hours: "24 hours, 7 days" }
                ].map((row, i) => (
                  <tr key={i}>
                    <th scope="row" style={{ padding: "13px 0", textAlign: "left", fontWeight: 600, borderBottom: "2px solid #D5DAE1" }}>
                      {row.day}
                    </th>
                    <td style={{ padding: "13px 0", textAlign: "right", borderBottom: "2px solid #D5DAE1" }}>
                      {row.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: "40px" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: "24px", fontWeight: 800 }}>Contact</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <a
                  href="tel:+19175304482"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontSize: "19px",
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "#15171C"
                  }}
                >
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  917.530.4482
                </a>
                <a
                  href="mailto:bmwshack@gmail.com"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontSize: "19px",
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "#15171C"
                  }}
                >
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  bmwshack@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ background: "#FFFFFF" }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 64px)",
          paddingRight: "clamp(20px, 5vw, 64px)",
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)"
        }}>
          <div style={{ maxWidth: "800px" }}>
            <h2 style={{
              margin: 0,
              fontSize: "clamp(32px, 4vw, 52px)",
              lineHeight: 1.1,
              fontWeight: 900,
              fontStyle: "italic"
            }}>
              About BMW Shack
            </h2>
            <p style={{ margin: "24px 0", fontSize: "19px", lineHeight: 1.7, color: "#4A505C" }}>
              BMW Shack is the premier independent BMW repair shop in Long Island, offering full service, maintenance, and repairs for all luxury European car brands. With over 10 years of quality auto service, we've built our reputation on honest work and fair prices.
            </p>
            <p style={{ margin: "24px 0", fontSize: "19px", lineHeight: 1.7, color: "#4A505C" }}>
              We specialize in BMW, Mercedes, Audi, and Volvo vehicles. Our technicians are trained on these specific brands and use factory-level diagnostic equipment to ensure accurate repairs.
            </p>
            <p style={{ margin: "24px 0 0", fontSize: "19px", lineHeight: 1.7, color: "#4A505C" }}>
              Whether you need routine maintenance, complex repairs, or performance upgrades, we're here to help. Stop by for a free estimate — no appointment necessary.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
