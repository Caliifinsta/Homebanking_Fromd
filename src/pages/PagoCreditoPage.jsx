import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Objeto de configuración de colores idéntico al tuyo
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

// Datos simulados (Mock Data) para que la interfaz se muestre con contenido real
const MOCK_CREDITOS = [
  { codcuentacredito: "CR-90821", pago_pendiente: "S/ 350.00", monto_cuota: 350, nrocuota: 3, fecha_vencimiento: "15/07/2026" },
  { codcuentacredito: "CR-11045", pago_pendiente: "S/ 1,200.00", monto_cuota: 400, nrocuota: 1, fecha_vencimiento: "20/07/2026" }
];

const MOCK_CUENTAS = [
  { codcuentaahorro: "CTA-100234", tipo: "Ahorro Soles", moneda: "PEN", saldo: 1500.50 },
  { codcuentaahorro: "CTA-554122", tipo: "Sueldo Verde", moneda: "PEN", saldo: 85.00 }
];

export default function PagoCreditoPage() {
  const { cod } = useParams();
  const navigate = useNavigate();

  // Estados locales con datos simulados
  const [creditos] = useState(MOCK_CREDITOS);
  const [cuentas] = useState(MOCK_CUENTAS);

  const [credito, setCredito] = useState(cod || MOCK_CREDITOS[0].codcuentacredito);
  const [origen, setOrigen] = useState(MOCK_CUENTAS[0].codcuentaahorro);
  const [monto, setMonto] = useState('');
  const [paso, setPaso] = useState('form'); // 'form' | 'confirm' | 'success'
  const [validacion, setValidacion] = useState(null);

  // Buscar información seleccionada
  const creditoSeleccionado = creditos.find(c => c.codcuentacredito === credito);
  const cuentaOrigen = cuentas.find(c => c.codcuentaahorro === origen);
  
  const montoAPagar = monto === '' ? (creditoSeleccionado ? creditoSeleccionado.monto_cuota : 0) : Number(monto);
  const saldoInsuficiente = cuentaOrigen && montoAPagar > cuentaOrigen.saldo;

  const handleContinuar = (e) => {
    e.preventDefault();
    if (!credito) return setValidacion("Seleccione un crédito.");
    if (!origen) return setValidacion("Seleccione una cuenta de origen.");
    if (monto !== '' && Number(monto) <= 0) return setValidacion("El monto debe ser mayor a cero.");
    if (saldoInsuficiente) return setValidacion("Saldo insuficiente en la cuenta seleccionada.");
    
    setValidacion(null);
    setPaso('confirm');
  };

  const handleConfirmar = () => {
    setPaso('success');
  };

  const handleNuevo = () => {
    setMonto('');
    setPaso('form');
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bgPage, fontFamily: C.sans, padding: "2rem 2.5rem" }}>
      
      {/* Botón Volver */}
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

      {/* Cabecera */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: 11, color: C.textLow, marginBottom: 4 }}>Operaciones › Pago de crédito</div>
        <h1 style={{ fontFamily: C.serif, fontSize: "1.7rem", fontWeight: 400, color: C.textDark, margin: 0 }}>
          Pago de crédito desde cuenta de ahorro
        </h1>
      </div>

      {/* Contenedor Principal Formulario / Pasos */}
      <div style={{
        background: C.white, border: `1px solid ${C.border}`, borderRadius: 14,
        padding: "2rem", maxWidth: 650, boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
      }}>
        
        {/* PASO 3: COMPROBANTE DE ÉXITO */}
        {paso === 'success' && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: C.greenFaint, color: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 1px", fontWeight: "bold" }}>✓</div>
              <h2 style={{ fontSize: 18, color: C.textDark, margin: "10px 0 2px" }}>Pago realizado con éxito</h2>
              <p style={{ fontSize: 13, color: C.textLow, margin: 0 }}>La operación ha sido procesada correctamente.</p>
            </div>

            <div style={{ background: C.bgSection, borderRadius: 8, padding: "1rem", marginBottom: "1.5rem" }}>
              {[
                { label: 'Crédito pagado', value: credito },
                { label: 'Cuenta debitada', value: origen },
                { label: 'Monto pagado', value: `S/ ${montoAPagar.toFixed(2)}` },
                { label: 'N° de operación', value: Math.floor(Math.random() * 900000) + 100000 },
              ].map((item, index) => (
                <div key={index} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderBottom: index < 3 ? `1px solid ${C.border}` : "none" }}>
                  <span style={{ color: C.textMid }}>{item.label}</span>
                  <span style={{ color: C.textDark, fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={handleNuevo} style={{ flex: 1, background: C.bgSection, color: C.textDark, border: "none", padding: "10px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Realizar otro pago</button>
              <button onClick={() => navigate('/dashboard')} style={{ flex: 1, background: C.green, color: C.white, border: "none", padding: "10px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Ir al inicio</button>
            </div>
          </div>
        )}

        {/* PASO 2: CONFIRMACIÓN */}
        {paso === 'confirm' && (
          <div>
            <h3 style={{ fontSize: 15, color: C.textDark, marginTop: 0, marginBottom: "1rem" }}>Confirma los datos de tu pago</h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>Crédito destino:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{credito}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>Cuenta de cargo:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{origen}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>N° de Cuota:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{creditoSeleccionado?.nrocuota}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>Monto total a pagar:</span><span style={{ color: C.teal, fontWeight: 700, fontSize: 15 }}>S/ {montoAPagar.toFixed(2)}</span></div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setPaso('form')} style={{ flex: 1, background: "transparent", color: C.textMid, border: `1px solid ${C.border}`, padding: "10px", borderRadius: 8, cursor: "pointer" }}>Volver</button>
              <button onClick={handleConfirmar} style={{ flex: 1, background: C.green, color: C.white, border: "none", padding: "10px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Confirmar Pago</button>
            </div>
          </div>
        )}

        {/* PASO 1: FORMULARIO */}
        {paso === 'form' && (
          <form onSubmit={handleContinuar} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            
            {validacion && (
              <div style={{ background: "#fff3cd", border: "1px solid #ffeeba", color: "#856404", padding: "10px", borderRadius: 8, fontSize: 13 }}>
                ⚠️ {validacion}
              </div>
            )}

            {/* Selector de Crédito */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Crédito a pagar</label>
              <select 
                value={credito} 
                onChange={(e) => setCredito(e.target.value)}
                style={{ padding: "10px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none", background: C.white }}
              >
                <option value="">— Seleccione un crédito —</option>
                {creditos.map((c) => (
                  <option key={c.codcuentacredito} value={c.codcuentacredito}>
                    {c.codcuentacredito} · Pendiente: {c.pago_pendiente}
                  </option>
                ))}
              </select>
            </div>

            {/* Caja Informativa de Cuota */}
            {creditoSeleccionado && (
              <div style={{ background: C.greenFaint, border: `1px solid ${C.greenBorder}`, borderRadius: 10, padding: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, color: C.greenDark, fontWeight: 700, textTransform: "uppercase" }}>Próxima cuota</div>
                  <div style={{ fontSize: 13, color: C.textDark, fontWeight: 500 }}>Cuota N° {creditoSeleccionado.nrocuota} · Vence {creditoSeleccionado.fecha_vencimiento}</div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: C.greenDark }}>
                  S/ {creditoSeleccionado.monto_cuota.toFixed(2)}
                </div>
              </div>
            )}

            {/* Grid 2 Columnas: Cuenta Origen y Monto */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              
              {/* Selector de Cuenta Origen */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Cuenta de ahorro origen</label>
                <select 
                  value={origen} 
                  onChange={(e) => setOrigen(e.target.value)}
                  style={{ padding: "10px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, background: C.white }}
                >
                  <option value="">— Seleccione una cuenta —</option>
                  {cuentas.map((c) => (
                    <option key={c.codcuentaahorro} value={c.codcuentaahorro}>
                      {c.codcuentaahorro} · Saldo: S/ {c.saldo.toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Input de Monto */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Monto a pagar (Opcional)</label>
                <input 
                  type="number" 
                  min="0" 
                  step="0.01"
                  placeholder={creditoSeleccionado ? String(creditoSeleccionado.monto_cuota) : "0.00"}
                  value={monto} 
                  onChange={(e) => setMonto(e.target.value)}
                  style={{ padding: "10px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>
            </div>

            {/* Hint de saldo disponible */}
            {cuentaOrigen && (
              <div style={{ fontSize: 12, color: saldoInsuficiente ? "#dc3545" : C.textLow, marginTop: -4, fontWeight: saldoInsuficiente ? 600 : 400 }}>
                {saldoInsuficiente 
                  ? `❌ Saldo insuficiente (Disponible: S/ ${cuentaOrigen.saldo.toFixed(2)})` 
                  : `✓ Saldo disponible: S/ ${cuentaOrigen.saldo.toFixed(2)}`
                }
              </div>
            )}

            {/* Botón de envío */}
            <button 
              type="submit" 
              disabled={saldoInsuficiente}
              style={{
                background: saldoInsuficiente ? C.textDim : C.green, 
                color: C.white, border: "none", padding: "12px", borderRadius: 8, 
                fontWeight: 600, fontSize: 14, cursor: saldoInsuficiente ? "not-allowed" : "pointer",
                marginTop: "0.5rem", transition: "background 0.2s"
              }}
            >
              Continuar al pago →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}