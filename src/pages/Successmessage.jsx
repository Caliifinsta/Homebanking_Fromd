// [4b] Mensaje de éxito — se muestra brevemente antes de redirigir al [5] Dashboard
// App.jsx hace el setTimeout para navegar automáticamente

export default function SuccessMessage() {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #1e6b22 0%, #2e8b30 50%, #4caf50 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif", padding: "2rem",
    }}>
      <div style={{ textAlign: "center", maxWidth: 420 }}>

        {/* Ícono animado */}
        <div style={{
          width: 100, height: 100, borderRadius: "50%", margin: "0 auto 1.5rem",
          background: "rgba(255,255,255,0.2)", border: "3px solid rgba(255,255,255,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48,
          animation: "pop 0.5s ease",
        }}>
          ✅
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)",
          borderRadius: 24, padding: "2.5rem",
          border: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.15)",
        }}>
          <h2 style={{ color: "#fff", fontWeight: 800, fontSize: 24, marginBottom: 10 }}>
            ¡Bienvenido!
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 1.7, marginBottom: "1.5rem" }}>
            Autenticación exitosa. Estás siendo redirigido a tu panel principal...
          </p>

          {/* Progress bar */}
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 100, height: 6, overflow: "hidden" }}>
            <div style={{
              height: "100%", background: "#fff", borderRadius: 100,
              animation: "progress 2.2s linear forwards",
              width: "0%",
            }} />
          </div>

          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 12 }}>
            Cargando tu dashboard...
          </div>
        </div>

        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: "1.5rem" }}>
          🔒 Banco GNB Perú S.A. — Conexión segura
        </div>
      </div>

      <style>{`
        @keyframes pop {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}