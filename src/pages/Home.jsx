// [1] Página Home (index)
// Botón "Banca por Internet" → navega a BancaInternet

import { useState, useEffect } from "react";

const SERVICES = [
  { icon: "💳", title: "Cuentas", desc: "Abre tu cuenta en minutos desde donde estés." },
  { icon: "🏠", title: "Préstamos", desc: "Créditos hipotecarios, personales y empresariales." },
  { icon: "📱", title: "Banca Móvil", desc: "Opera 24/7 desde tu celular con total seguridad." },
  { icon: "🔒", title: "Seguros", desc: "Protege lo que más importa con nuestros planes." },
  { icon: "💰", title: "Depósitos", desc: "Inversiones con los mejores rendimientos del mercado." },
  { icon: "🌐", title: "Transferencias", desc: "Envía dinero al instante a cualquier banco del Perú." },
];

const STATS = [
  { value: "30+", label: "Años de experiencia" },
  { value: "200K+", label: "Clientes satisfechos" },
  { value: "60+", label: "Agencias en el país" },
  { value: "99.9%", label: "Disponibilidad digital" },
];

const NAV_LINKS = ["Quiénes Somos", "Banca Personas", "Banca Empresas", "Pensionista", "Contacto"];

// ★ Logo reutilizable: ícono + imagen + nombre, con fallback si la imagen no carga
function Logo({ light }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 42, height: 42, borderRadius: 8,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, overflow: "hidden",
      }}>
        {!imgError ? (
          <img
            src="https://play-lh.googleusercontent.com/XGJFs4egpYnch5EKRPepi6_Ngb3QUb4IuQXEFVueYVIltywXWncFVVyVydpTx135CJXMP27UY6_IjQQz1l7Rzw=w480-h960-rw"
            alt="Logo GNB"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 8 }}
          />
        ) : (
          <span style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>G</span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{
          fontWeight: 800, fontSize: 17, letterSpacing: -0.3,
          color: light ? "#fff" : "#1a1a2e",
        }}>
          BANCO <span style={{ color: light ? "#b8f0b8" : "#2c7a2e" }}>GNB</span>
        </span>
        <span style={{
          fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
          color: light ? "rgba(255,255,255,0.75)" : "#888",
        }}>
          PERÚ
        </span>
      </div>
    </div>
  );
}

export default function Home({ onGoToBanca }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("personas");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#1a1a2e", minHeight: "100vh", background: "#f7f9f7" }}>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.3s ease", padding: "0 2rem",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>

          <Logo light={!scrolled} />

          <div style={{ display: "flex", gap: "1.8rem", alignItems: "center" }}>
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" style={{
                textDecoration: "none",
                color: scrolled ? "#333" : "#fff",
                fontWeight: 500, fontSize: 14, transition: "color 0.2s",
              }}
                onMouseEnter={e => e.target.style.color = "#5cb85c"}
                onMouseLeave={e => e.target.style.color = scrolled ? "#333" : "#fff"}
              >{l}</a>
            ))}
            <button
              onClick={onGoToBanca}
              style={{
                background: "linear-gradient(135deg, #5cb85c, #3a7d44)",
                color: "#fff", border: "none", borderRadius: 8,
                padding: "10px 22px", fontWeight: 700, fontSize: 14,
                cursor: "pointer", boxShadow: "0 4px 14px rgba(92,184,92,0.4)",
                transition: "transform 0.15s, box-shadow 0.15s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
              🏦 Banca por Internet
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #1a3d1c 0%, #2c7a2e 40%, #4caf50 80%, #a5d6a7 100%)",
        display: "flex", flexDirection: "column", justifyContent: "center",
        position: "relative", overflow: "hidden", paddingTop: 72,
      }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", width: "100%" }}>
          <div>
            <div style={{
              display: "inline-block", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
              borderRadius: 100, padding: "6px 18px", fontSize: 13, color: "#fff", fontWeight: 600,
              marginBottom: "1.5rem", border: "1px solid rgba(255,255,255,0.3)",
            }}>
              ✨ Banca digital 24/7
            </div>
            <h1 style={{
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)", fontWeight: 800, color: "#fff",
              lineHeight: 1.15, marginBottom: "1.2rem", letterSpacing: -1,
            }}>
              Tu banco siempre<br />
              <span style={{ color: "#b8f0b8" }}>disponible,</span><br />donde estés.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 18, lineHeight: 1.7, marginBottom: "2rem", maxWidth: 480 }}>
              Abre cuentas, realiza transferencias y accede a todos nuestros servicios con total seguridad.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                onClick={onGoToBanca}
                style={{
                  background: "#fff", color: "#2c7a2e", border: "none", borderRadius: 10,
                  padding: "14px 28px", fontWeight: 700, fontSize: 16, cursor: "pointer",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.15)", transition: "transform 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                Ingresa a Banca por Internet →
              </button>
              <button style={{
                background: "rgba(255,255,255,0.15)", color: "#fff",
                border: "2px solid rgba(255,255,255,0.5)", borderRadius: 10,
                padding: "14px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer",
              }}>
                Abre tu cuenta
              </button>
            </div>
          </div>

          {/* Floating card */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              background: "rgba(255,255,255,0.13)", backdropFilter: "blur(20px)",
              borderRadius: 24, padding: "2rem", border: "1px solid rgba(255,255,255,0.25)",
              width: 340, maxWidth: "100%", boxShadow: "0 24px 64px rgba(0,0,0,0.15)",
            }}>
              <div style={{
                background: "linear-gradient(135deg, #1a73e8, #0d47a1)",
                borderRadius: 16, padding: "1.5rem", marginBottom: "1.5rem", color: "#fff",
              }}>
                <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 8 }}>Cuenta Corriente</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 16 }}>S/ 12,480.50</div>
                <div style={{ fontSize: 13, opacity: 0.8 }}>**** **** **** 4821</div>
                <div style={{ fontSize: 11, opacity: 0.6, marginTop: 4 }}>BANCO GNB PERÚ</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {["💸 Transferir", "📊 Movimientos", "📱 Recargar", "💰 Depósito"].map((a) => (
                  <div key={a} style={{
                    background: "rgba(255,255,255,0.9)", borderRadius: 12,
                    padding: "12px", textAlign: "center", fontSize: 13, fontWeight: 600, color: "#333", cursor: "pointer",
                  }}>{a}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: -2, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 80 }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f7f9f7" />
          </svg>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "#fff", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "#2c7a2e" }}>{s.value}</div>
              <div style={{ fontSize: 14, color: "#666", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section style={{ background: "#f7f9f7", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, color: "#1a1a2e", marginBottom: 8 }}>Soluciones para cada cliente</h2>
            <p style={{ color: "#666", fontSize: 16 }}>Elige tu perfil y descubre lo que tenemos para ti</p>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: "2.5rem" }}>
            {[{ id: "personas", label: "Personas" }, { id: "empresas", label: "Empresas" }, { id: "pensionista", label: "Pensionista" }].map((t) => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                padding: "10px 24px", borderRadius: 100, fontWeight: 600, fontSize: 14,
                border: "2px solid", borderColor: activeTab === t.id ? "#5cb85c" : "#ddd",
                background: activeTab === t.id ? "#5cb85c" : "#fff",
                color: activeTab === t.id ? "#fff" : "#555", cursor: "pointer", transition: "all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {SERVICES.map((s) => (
              <div key={s.title} style={{
                background: "#fff", borderRadius: 16, padding: "1.8rem",
                border: "1px solid #eee", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 17, color: "#1a1a2e", marginBottom: 6 }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                <div style={{ marginTop: 16, color: "#2c7a2e", fontWeight: 600, fontSize: 13 }}>Conocer más →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg, #1a73e8, #0d47a1)", padding: "5rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 12 }}>¿Aún no eres cliente GNB?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 17, lineHeight: 1.7, marginBottom: "2rem" }}>
            Abre tu cuenta en minutos y empieza a disfrutar de todos los beneficios.
          </p>
          <button style={{
            background: "#fff", color: "#1a73e8", border: "none", borderRadius: 10,
            padding: "14px 32px", fontWeight: 700, fontSize: 16, cursor: "pointer",
          }}>Abrir cuenta gratis →</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a2e", color: "#aaa", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ marginBottom: 14 }}><Logo light /></div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 260 }}>Banco GNB Perú S.A. - RUC 20513074370. © 2026 Banco GNB Sudameris S.A.</p>
            <div style={{ marginTop: 10, fontSize: 13 }}>
              <div>Lima: (511) 616-4722</div>
              <div>Provincias: 0801-00088</div>
            </div>
          </div>
          {[
            { title: "Productos", items: ["Cuentas", "Préstamos", "Tarjetas", "Seguros"] },
            { title: "Empresa", items: ["Quiénes somos", "Trabaja con nosotros", "Prensa"] },
            { title: "Ayuda", items: ["Preguntas frecuentes", "Canales de atención", "Reclamaciones"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>{col.title}</h4>
              {col.items.map((item) => (
                <div key={item} style={{ marginBottom: 8 }}>
                  <a href="#" style={{ color: "#888", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color = "#5cb85c"}
                    onMouseLeave={e => e.target.style.color = "#888"}
                  >{item}</a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}