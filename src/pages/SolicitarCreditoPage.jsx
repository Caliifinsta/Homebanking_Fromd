import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const C = {
  white:       "#ffffff",
  bgPage:      "#f4f6f4",
  bgSection:   "#eef2ee",
  green:       "#3d8b3d",
  greenDark:   "#2d6e2d",
  greenFaint:  "rgba(61,139,61,0.08)",
  greenBorder: "rgba(61,139,61,0.2)",
  teal:        "#17a89e",
  textDark:    "#1a1a1a",
  textMid:     "#555555",
  textLow:     "#888888",
  textDim:     "#bbbbbb",
  border:      "#e0e5e0",
  sans:        "'DM Sans', system-ui, sans-serif",
  serif:       "'Playfair Display', Georgia, serif",
};

const ACTIVIDADES = [
  { cod: '0111', label: '0111 — Cultivo de cereales (excepto arroz)' },
  { cod: '4711', label: '4711 — Comercio minorista (bodega/abarrotes)' },
  { cod: '4771', label: '4771 — Comercio minorista de prendas de vestir' },
  { cod: '4520', label: '4520 — Mantenimiento y reparación de vehículos' },
  { cod: '5610', label: '5610 — Restaurantes y servicio de comidas' },
  { cod: '4100', label: '4100 — Construcción de edificios' },
  { cod: '4923', label: '4923 — Transporte de carga por carretera' },
  { cod: '9601', label: '9601 — Lavado y limpieza de prendas' },
];

export default function SolicitarCreditoPage() {
  const navigate = useNavigate();

  const [validacion, setValidacion] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    montosolicitud: '',
    plazo: '',
    codtipocredito: 'CO',
    codactividadeconomica: '0111',
    montoingresoneto: '',
  });

  const setF = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setValidacion(null);

    const monto = Number(form.montosolicitud);
    const plazo = parseInt(form.plazo, 10);
    const ingreso = Number(form.montoingresoneto);

    if (monto <= 0) return setValidacion('Ingrese un monto de solicitud válido.');
    if (!plazo || plazo <= 0) return setValidacion('Ingrese un plazo (número de cuotas) válido.');
    if (ingreso <= 0) return setValidacion('Ingrese su ingreso neto mensual.');
    if (!form.codactividadeconomica) return setValidacion('Seleccione una actividad económica.');

    setLoading(true);
    try {
      const response = await API.post('/creditos/solicitar', {
        montosolicitud: monto,
        plazo: plazo,
        codtipocredito: form.codtipocredito,
        codactividadeconomica: form.codactividadeconomica,
        montoingresoneto: ingreso,
      });

      setResult(response.data);
    } catch (err) {
      console.error("Error al solicitar crédito:", err);

      if (err.response && err.response.status === 401) {
        setValidacion('Tu sesión expiró. Vuelve a iniciar sesión.');
      } else if (err.response && err.response.data && err.response.data.detail) {
        setValidacion(err.response.data.detail);
      } else {
        setValidacion('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
      }
    }
    setLoading(false);
  };

  const nuevaSolicitud = () => {
    setResult(null);
    setForm({ montosolicitud: '', plazo: '', codtipocredito: 'CO', codactividadeconomica: '0111', montoingresoneto: '' });
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bgPage, fontFamily: C.sans, padding: "2rem 2.5rem" }}>

      <button
        onClick={() => navigate('/operaciones')}
        style={{
          background: "transparent", border: "none", color: C.green,
          fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex",
          alignItems: "center", gap: 6, marginBottom: "1.5rem", padding: 0
        }}
      >
        ← Volver a Operaciones
      </button>

      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: 11, color: C.textLow, marginBottom: 4 }}>Operaciones › Solicitar préstamo</div>
        <h1 style={{ fontFamily: C.serif, fontSize: "1.7rem", fontWeight: 400, color: C.textDark, margin: 0 }}>
          Solicitud de Crédito — Producto Digital
        </h1>
      </div>

      <div style={{
        background: C.white, border: `1px solid ${C.border}`, borderRadius: 14,
        padding: "2rem", maxWidth: 650, boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
      }}>

        {result ? (
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: 16, color: C.textDark, margin: "0 0 6px 0", fontWeight: 700 }}>✓ Solicitud registrada</h3>
              <p style={{ marginTop: 0, fontSize: 13, color: C.textMid }}>{result.mensaje}</p>

              <div style={{ background: C.bgSection, borderRadius: 8, padding: "1rem", margin: "1rem 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ color: C.textMid }}>Código de solicitud:</span>
                  <span style={{ color: C.textDark, fontWeight: 600 }}>{result.codsolicitud}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ color: C.textMid }}>Estado:</span>
                  <span style={{ background: "#fff3cd", color: "#856404", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}> En Evaluación </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ color: C.textMid }}>Monto solicitado:</span>
                  <span style={{ color: C.textDark, fontWeight: 600 }}>S/ {Number(result.montosolicitud).toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0" }}>
                  <span style={{ color: C.textMid }}>Plazo:</span>
                  <span style={{ color: C.textDark, fontWeight: 600 }}>{result.plazo} cuotas</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#e87d1e', background: 'rgba(232,125,30,0.07)', padding: '10px', borderRadius: 8, fontSize: 12, lineHeight: 1.4 }}>
                ⏳ Su solicitud pasará por evaluación del banco (core financiero). Le notificaremos el resultado en un plazo máximo de 24 horas.
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={nuevaSolicitud} style={{ flex: 1, background: C.bgSection, color: C.textDark, border: "none", padding: "12px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontFamily: C.sans }}>Nueva solicitud</button>
              <button onClick={() => navigate('/dashboard')} style={{ flex: 1, background: C.green, color: C.white, border: "none", padding: "12px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontFamily: C.sans }}>Ir al inicio</button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

            {validacion && (
              <div style={{ background: "#fff3cd", border: "1px solid #ffeeba", color: "#856404", padding: "10px", borderRadius: 8, fontSize: 13 }}>
                ⚠️ {validacion}
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="monto" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Monto solicitado (S/)</label>
                <input
                  id="monto"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="0.00"
                  value={form.montosolicitud}
                  onChange={setF('montosolicitud')}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="plazo" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Plazo (n° de cuotas / meses)</label>
                <input
                  id="plazo"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="12"
                  value={form.plazo}
                  onChange={setF('plazo')}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="tipo" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Tipo de crédito</label>
                <select
                  id="tipo"
                  value={form.codtipocredito}
                  onChange={setF('codtipocredito')}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, background: C.white }}
                >
                  <option value="CO">CO — Consumo</option>
                  <option value="ME">ME — Microempresa</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="ingreso" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Ingreso neto mensual (S/)</label>
                <input
                  id="ingreso"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.montoingresoneto}
                  onChange={setF('montoingresoneto')}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="actividad" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Actividad económica (CIIU)</label>
              <select
                id="actividad"
                value={form.codactividadeconomica}
                onChange={setF('codactividadeconomica')}
                style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, background: C.white }}
              >
                {ACTIVIDADES.map((a) => (
                  <option key={a.cod} value={a.cod}>{a.label}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? C.greenFaint : C.green,
                color: loading ? C.green : C.white,
                border: "none",
                padding: "12px", borderRadius: 8, fontWeight: 600, fontSize: 14,
                cursor: loading ? "not-allowed" : "pointer", marginTop: "0.5rem", display: "flex",
                alignItems: "center", justifyContent: "center", gap: 8
              }}
            >
              {loading ? "Enviando solicitud..." : "📝 Enviar solicitud de evaluación"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}