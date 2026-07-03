// [5] Dashboard — Panel principal post-login
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const MOVIMIENTOS = [
  { desc: "Transferencia recibida - Juan P.", monto: "+S/ 500.00", fecha: "17 May 2026", tipo: "entrada" },
  { desc: "Pago Claro Perú", monto: "-S/ 89.90", fecha: "16 May 2026", tipo: "salida" },
  { desc: "Compra supermercado Wong", monto: "-S/ 245.30", fecha: "15 May 2026", tipo: "salida" },
  { desc: "Abono sueldo", monto: "+S/ 3,200.00", fecha: "14 May 2026", tipo: "entrada" },
  { desc: "Retiro cajero BCP", monto: "-S/ 400.00", fecha: "13 May 2026", tipo: "salida" },
  { desc: "Transferencia enviada - María L.", monto: "-S/ 150.00", fecha: "12 May 2026", tipo: "salida" },
];

const CUENTAS = [
  { tipo: "Cuenta Corriente", numero: "**** 4821", saldo: "S/ 12,480.50", color: ["#1a73e8", "#0d47a1"] },
  { tipo: "Cuenta Ahorros", numero: "**** 3305", saldo: "S/ 5,230.00", color: ["#2c7a2e", "#1a4d1c"] },
];

const ACCIONES = [
  { icon: "💸", label: "Transferir" },
  { icon: "📊", label: "Movimientos" },
  { icon: "💳", label: "Tarjetas" },
  { icon: "📱", label: "Recargar" },
  { icon: "🧾", label: "Pagos" },
  { icon: "💰", label: "Depósito" },
];

// ★ Logo reutilizable — igual que en Home.jsx
function Logo({ light = true }) {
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

export default function Dashboard({ onLogout }) {
  const [activeCuenta, setActiveCuenta] = useState(0);
  const [activeNav, setActiveNav] = useState("inicio");
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f0", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* TOPBAR */}
      <div style={{
        background: "linear-gradient(135deg, #2c7a2e, #1a4d1c)",
        padding: "0 2rem", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
      }}>

      {/* Logo oficial */}
      <Logo light />

      {/* Nav con Enrutamiento Real */}
      <div style={{ display: "flex", gap: 4 }}>
        {[
          { id: "inicio", label: "🏠 Inicio", path: "/dashboard" },
          { id: "cuentas", label: "💳 Cuentas", path: "/cuentas" },
          { id: "prestamos", label: "💸 Préstamos", path: "/prestamos" },
          { id: "operaciones", label: "🧾 Operaciones", path: "/operaciones" },
        ].map((n) => (
          <button 
            key={n.id} 
            onClick={() => navigate(n.path)} // ← Cambiado para usar React Router
            style={{
              padding: "8px 16px", borderRadius: 8, border: "none",
              fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s",
              background: n.id === "inicio" ? "rgba(255,255,255,0.2)" : "transparent", // Resalta "Inicio" por defecto
              color: "#fff",
            }}
          >
            {n.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 14,
        }}>D</div>
        <div>
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>Demo User</div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>Banca Personal</div>
        </div>
        <button onClick={onLogout} style={{
          background: "rgba(255,255,255,0.15)", color: "#fff",
          border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8,
          padding: "6px 14px", fontWeight: 600, fontSize: 13, cursor: "pointer",
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
        >
          Salir
        </button>
      </div>
    </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem" }}>

        {/* Greeting */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontWeight: 800, fontSize: 24, color: "#1a1a2e", marginBottom: 4 }}>
            ¡Hola, Demo! 👋
          </h1>
          <p style={{ color: "#666", fontSize: 15 }}>Aquí tienes un resumen de tus finanzas al 17 de mayo 2026.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "1.5rem" }}>

          {/* LEFT COLUMN */}
          <div>
            {/* Cuentas */}
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.8 }}>Mis cuentas</div>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                {CUENTAS.map((c, i) => (
                  <button key={i} onClick={() => setActiveCuenta(i)} style={{
                    flex: 1, padding: "8px 12px", borderRadius: 8, border: "2px solid",
                    borderColor: activeCuenta === i ? "#5cb85c" : "#ddd",
                    background: activeCuenta === i ? "#f0faf0" : "#fff",
                    cursor: "pointer", fontSize: 12, fontWeight: 600,
                    color: activeCuenta === i ? "#2c7a2e" : "#888", transition: "all 0.2s",
                  }}>{c.tipo}</button>
                ))}
              </div>

              {/* Tarjeta activa */}
              <div style={{
                background: `linear-gradient(135deg, ${CUENTAS[activeCuenta].color[0]}, ${CUENTAS[activeCuenta].color[1]})`,
                borderRadius: 20, padding: "1.8rem", color: "#fff",
                position: "relative", overflow: "hidden",
                boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
              }}>
                <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
                <div style={{ position: "absolute", bottom: -20, left: 60, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
                <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 8 }}>{CUENTAS[activeCuenta].tipo}</div>
                <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 20 }}>{CUENTAS[activeCuenta].saldo}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 2 }}>Número de cuenta</div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{CUENTAS[activeCuenta].numero}</div>
                  </div>
                  <div style={{ fontSize: 11, opacity: 0.6 }}>BANCO GNB PERÚ</div>
                </div>
              </div>
            </div>

            {/* Acciones rápidas */}
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.8 }}>Acciones rápidas</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {ACCIONES.map((a) => (
                  <div key={a.label} style={{
                    background: "#fff", borderRadius: 14, padding: "1rem",
                    textAlign: "center", cursor: "pointer",
                    border: "1px solid #eee", transition: "all 0.2s",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; e.currentTarget.style.borderColor = "#5cb85c"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#eee"; }}
                  >
                    <div style={{ fontSize: 26, marginBottom: 6 }}>{a.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#444" }}>{a.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {/* Resumen financiero */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "1.5rem" }}>
              {[
                { label: "Ingresos del mes", value: "S/ 3,700.00", icon: "📈", color: "#2c7a2e", bg: "#f0faf0" },
                { label: "Gastos del mes", value: "S/ 885.20", icon: "📉", color: "#dc3545", bg: "#fff5f5" },
                { label: "Saldo total", value: "S/ 17,710.50", icon: "💰", color: "#1a73e8", bg: "#f0f7ff" },
                { label: "Tarjetas activas", value: "2 tarjetas", icon: "💳", color: "#6f42c1", bg: "#f8f5ff" },
              ].map((s) => (
                <div key={s.label} style={{
                  background: s.bg, borderRadius: 14, padding: "1.2rem",
                  border: `1px solid ${s.color}22`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 20 }}>{s.icon}</span>
                    <span style={{ fontSize: 12, color: "#888", fontWeight: 500 }}>{s.label}</span>
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Movimientos */}
            <div style={{ background: "#fff", borderRadius: 18, padding: "1.5rem", border: "1px solid #eee", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: "#1a1a2e" }}>Últimos movimientos</h3>
                <a href="#" style={{ color: "#1a73e8", fontSize: 13, fontWeight: 500, textDecoration: "none" }}>Ver todos →</a>
              </div>
              {MOVIMIENTOS.map((m, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i < MOVIMIENTOS.length - 1 ? "1px solid #f5f5f5" : "none",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: "50%",
                      background: m.tipo === "entrada" ? "#f0faf0" : "#fff5f5",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                    }}>
                      {m.tipo === "entrada" ? "⬆️" : "⬇️"}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{m.desc}</div>
                      <div style={{ fontSize: 11, color: "#aaa" }}>{m.fecha}</div>
                    </div>
                  </div>
                  <div style={{
                    fontSize: 14, fontWeight: 700,
                    color: m.tipo === "entrada" ? "#2c7a2e" : "#dc3545",
                  }}>{m.monto}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}