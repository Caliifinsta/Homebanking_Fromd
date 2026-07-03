// [2] Interfaz de Banca por Internet
// Login conectado a FastAPI → POST /api/auth/login
// Campos: N° de tarjeta de ahorros, DNI, Clave de Internet

import { useState } from "react";
import API from "../api"; // ← Importamos la instancia centralizada de Axios configurada previamente

// ★ Mismo logo que en Home.jsx, para que sea consistente en todo el sitio
function Logo() {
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
        <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: -0.3, color: "#fff" }}>
          BANCO <span style={{ color: "#b8f0b8" }}>GNB</span>
        </span>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.5, color: "rgba(255,255,255,0.75)" }}>
          PERÚ
        </span>
      </div>
    </div>
  );
}

export default function BancaInternet({ onLoginSuccess, onLoginError, onGoHome }) {
  const [tarjeta, setTarjeta] = useState("");
  const [dni, setDni] = useState("");
  const [clave, setClave] = useState("");
  const [showClave, setShowClave] = useState(false);
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!tarjeta || !dni || !clave) return;
    setLoading(true);

    try {
      // Enviamos las llaves exactamente como las pide tu LoginRequest de Pydantic
      const response = await API.post("/auth/login", {
        username: tarjeta,
        password: clave,
      });

      const data = response.data;

      // Guardamos el token JWT que viene en la LoginResponse
      localStorage.setItem("token", data.access_token);
      
      // Guardamos la información del cliente que viene en 'cliente' (según tu clase ClienteInfo)
      if (data.cliente) {
        localStorage.setItem("user", JSON.stringify(data.cliente));
      }

      // Pasamos la data a App.jsx
      onLoginSuccess(data);

    } catch (err) {
      console.error("Error de autenticación:", err);
      
      if (err.response && err.response.data && err.response.data.detail) {
        onLoginError(err.response.data.detail);
      } else {
        onLoginError("No se pudo conectar con el servidor. Verifica que el backend de FastAPI esté corriendo.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (name) => ({
    width: "100%",
    padding: "13px 44px 13px 40px",
    borderRadius: 10,
    border: `2px solid ${focused === name ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)"}`,
    fontSize: 15,
    outline: "none",
    background: "rgba(255,255,255,0.92)",
    color: "#1a1a2e",
    transition: "all 0.2s",
    boxSizing: "border-box",
  });

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(160deg, #2c7a2e 0%, #4caf50 60%, #a5d6a7 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* TOP BAR */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1.2rem 2.5rem",
        background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      }}>
        <div onClick={onGoHome} style={{ cursor: "pointer" }}>
          <Logo />
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Red de Agencias", "Regístrate"].map((l) => (
            <a key={l} href="#" style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div style={{
        flex: 1,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "2rem", gap: "5rem", flexWrap: "wrap",
      }}>

        {/* CARD LOGIN */}
        <div style={{
          background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)",
          borderRadius: 24, padding: "2.5rem",
          border: "1px solid rgba(255,255,255,0.3)",
          width: 380, maxWidth: "100%",
          boxShadow: "0 24px 64px rgba(0,0,0,0.15)",
        }}>
          <h2 style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4, textAlign: "center" }}>
            Acceso a Banca por Internet
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginBottom: "1.8rem", textAlign: "center" }}>
            Ingresa tus credenciales para continuar
          </p>

          {/* N° DE TARJETA DE AHORROS */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>
              N° de tarjeta de ahorros
            </label>
            <div style={{ position: "relative" }}>
              <span style={{
                position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                fontSize: 16, opacity: 0.5, pointerEvents: "none",
              }}>💳</span>
              <input
                type="text"
                placeholder="Ej. cli000007"
                value={tarjeta}
                onChange={(e) => setTarjeta(e.target.value)}
                onFocus={() => setFocused("tarjeta")}
                onBlur={() => setFocused(null)}
                style={inputStyle("tarjeta")}
              />
            </div>
          </div>

          {/* DNI */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>
              DNI
            </label>
            <div style={{ position: "relative" }}>
              <span style={{
                position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                fontSize: 16, opacity: 0.5, pointerEvents: "none",
              }}>🪪</span>
              <input
                type="text"
                placeholder="Ej. 11200007"
                maxLength={8}
                inputMode="numeric"
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                onFocus={() => setFocused("dni")}
                onBlur={() => setFocused(null)}
                style={inputStyle("dni")}
              />
            </div>
          </div>

          {/* CLAVE DE INTERNET */}
          <div style={{ marginBottom: "1.8rem" }}>
            <label style={{ color: "rgba(255,255,255,0.9)", fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>
              Clave de Internet
            </label>
            <div style={{ position: "relative" }}>
              <span style={{
                position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
                fontSize: 16, opacity: 0.5, pointerEvents: "none",
              }}>🔑</span>
              <input
                type={showClave ? "text" : "password"}
                placeholder="••••••••"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                onFocus={() => setFocused("clave")}
                onBlur={() => setFocused(null)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                style={inputStyle("clave")}
              />
              <button
                onClick={() => setShowClave(!showClave)}
                style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: 16, opacity: 0.5, padding: 0,
                }}
              >
                {showClave ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* BOTÓN */}
          <button
            onClick={handleSubmit}
            disabled={loading || !tarjeta || !dni || !clave}
            style={{
              width: "100%", padding: "14px",
              background: loading || !tarjeta || !dni || !clave
                ? "rgba(26,115,232,0.45)"
                : "linear-gradient(135deg, #1a73e8, #0d47a1)",
              color: "#fff", border: "none", borderRadius: 12,
              fontWeight: 800, fontSize: 16, letterSpacing: 0.5,
              cursor: loading || !tarjeta || !dni || !clave ? "not-allowed" : "pointer",
              boxShadow: "0 6px 20px rgba(26,115,232,0.4)",
              transition: "all 0.2s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
            onMouseEnter={e => { if (!loading && tarjeta && dni && clave) e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {loading ? (
              <>
                <span style={{
                  width: 16, height: 16,
                  border: "2px solid rgba(255,255,255,0.4)",
                  borderTopColor: "#fff", borderRadius: "50%",
                  display: "inline-block", animation: "spin 0.7s linear infinite",
                }} />
                Verificando...
              </>
            ) : "INGRESAR →"}
          </button>

          {/* LINKS */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: "1.5rem", alignItems: "center" }}>
            {[
              "Acceder sin token (sólo con contraseña)",
              "Vinculación de token Banca por Internet",
              "Olvidé mi contraseña",
            ].map((l) => (
              <a key={l} href="#" style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, textDecoration: "none" }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.8)"}
              >{l}</a>
            ))}
          </div>
        </div>

        {/* INFO DERECHA */}
        <div style={{ maxWidth: 380 }}>
          <div style={{
            display: "inline-block", background: "rgba(255,255,255,0.15)",
            borderRadius: 100, padding: "6px 16px", fontSize: 12,
            color: "#fff", fontWeight: 600, marginBottom: "1.5rem",
            border: "1px solid rgba(255,255,255,0.25)",
          }}>
            🔒 Conexión segura SSL 256-bit
          </div>
          <h1 style={{
            color: "#fff", fontSize: "clamp(1.8rem, 2.5vw, 2.6rem)",
            fontWeight: 800, lineHeight: 1.2, marginBottom: "1rem", letterSpacing: -1,
          }}>
            Bienvenido a la<br /><span style={{ color: "#b8f0b8" }}>Banca por Internet</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, lineHeight: 1.7, marginBottom: "1.5rem" }}>
            Una nueva y mejor manera de estar conectados. Opera con comodidad y rapidez los 365 días del año.
          </p>
          {[
            { icon: "⚡", text: "Transferencias en tiempo real" },
            { icon: "📱", text: "Sincronizado con Banca Móvil" },
            { icon: "🛡️", text: "Protección contra fraudes 24/7" },
            { icon: "💳", text: "Gestiona todas tus cuentas y tarjetas" },
          ].map((f) => (
            <div key={f.text} style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "rgba(255,255,255,0.12)",
              borderRadius: 12, padding: "12px 16px", marginBottom: 10,
              border: "1px solid rgba(255,255,255,0.2)",
            }}>
              <span style={{ fontSize: 18 }}>{f.icon}</span>
              <span style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        textAlign: "center", padding: "1rem",
        borderTop: "1px solid rgba(255,255,255,0.15)",
        color: "rgba(255,255,255,0.55)", fontSize: 12,
      }}>
        Lima: (511) 616-4722  |  Provincias: 0801-00088  | 
        Banco GNB Perú S.A. - RUC 20513074370
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}