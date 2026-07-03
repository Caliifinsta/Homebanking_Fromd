// [4a] Mensaje de error — permanece en login con opción de reintentar

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #1a1a2e 0%, #2d1b1b 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif", padding: "2rem",
    }}>
      <div style={{ textAlign: "center", maxWidth: 420 }}>

        {/* Ícono */}
        <div style={{
          width: 90, height: 90, borderRadius: "50%", margin: "0 auto 1.5rem",
          background: "rgba(220,53,69,0.15)", border: "3px solid rgba(220,53,69,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40,
        }}>
          ❌
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)",
          borderRadius: 24, padding: "2.5rem",
          border: "1px solid rgba(220,53,69,0.3)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
        }}>
          <h2 style={{ color: "#ff6b6b", fontWeight: 800, fontSize: 22, marginBottom: 10 }}>
            Acceso denegado
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.7, marginBottom: "2rem" }}>
            {message || "Las credenciales ingresadas no son correctas. Por favor verifica tu usuario y clave e intenta nuevamente."}
          </p>

          <div style={{
            background: "rgba(220,53,69,0.1)", borderRadius: 12, padding: "1rem",
            border: "1px solid rgba(220,53,69,0.2)", marginBottom: "1.5rem",
          }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.6 }}>
              💡 <strong style={{ color: "rgba(255,255,255,0.85)" }}>Recuerda:</strong> Usa las credenciales de prueba:<br />
              Usuario: <span style={{ color: "#7eff7e", fontWeight: 600 }}>demo</span> &nbsp;/&nbsp;
              Clave: <span style={{ color: "#7eff7e", fontWeight: 600 }}>123456</span>
            </div>
          </div>

          <button
            onClick={onRetry}
            style={{
              width: "100%", padding: "14px",
              background: "linear-gradient(135deg, #dc3545, #a71d2a)",
              color: "#fff", border: "none", borderRadius: 12,
              fontWeight: 700, fontSize: 16, cursor: "pointer",
              boxShadow: "0 6px 20px rgba(220,53,69,0.35)",
              transition: "transform 0.15s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            Intentar nuevamente →
          </button>
        </div>

        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: "1.5rem" }}>
          ¿Olvidaste tus datos? Llama al{" "}
          <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>(511) 616-4722</span>
        </div>
      </div>
    </div>
  );
}