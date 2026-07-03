import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Constante de diseño unificado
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

// Íconos visuales embebidos sin dependencias externas
const ICONOS = {
  LUZ: { char: "⚡", color: '#f7941e', bg: 'rgba(247,148,30,0.1)' },
  AGUA: { char: "💧", color: '#29b6f6', bg: 'rgba(41,182,246,0.1)' },
  TEL: { char: "📞", color: '#8e24aa', bg: 'rgba(142,36,170,0.1)' },
  CABLE: { char: "📺", color: '#00a9a5', bg: 'rgba(0,169,165,0.1)' },
  GAS: { char: "🔥", color: '#b50f22', bg: 'rgba(181,15,34,0.1)' },
  MUNI: { char: "🏢", color: '#4caf50', bg: 'rgba(76,175,80,0.1)' },
};

// Catálogo simulado de servicios
const MOCK_SERVICIOS = [
  { codservicio: 'LUZ', nombre: 'Enel / Luz del Sur' },
  { codservicio: 'AGUA', nombre: 'Sedapal' },
  { codservicio: 'TEL', nombre: 'Movistar / Claro' },
  { codservicio: 'CABLE', nombre: 'DirectTV' },
  { codservicio: 'GAS', nombre: 'Calidda' },
  { codservicio: 'MUNI', nombre: 'Arbitrios Mun.' },
];

const MOCK_CUENTAS = [
  { codcuentaahorro: "CTA-100234", tipo: "Ahorro Soles", saldo: 1500.50 },
  { codcuentaahorro: "CTA-554122", tipo: "Sueldo Verde", saldo: 85.00 }
];

export default function PagoServiciosPage() {
  const navigate = useNavigate();

  // Estados locales con datos fijos para renderizado inmediato
  const [servicios] = useState(MOCK_SERVICIOS);
  const [cuentas] = useState(MOCK_CUENTAS);

  const [paso, setPaso] = useState('form'); // 'form' | 'confirm' | 'success'
  const [codservicio, setCodservicio] = useState('');
  const [codsuministro, setCodsuministro] = useState('');
  const [origen, setOrigen] = useState(MOCK_CUENTAS[0].codcuentaahorro);
  const [monto, setMonto] = useState('');
  const [validacion, setValidacion] = useState(null);

  const servSeleccionado = servicios.find((s) => s.codservicio === codservicio);
  const cuentaOrigen = cuentas.find((c) => c.codcuentaahorro === origen);
  const saldoInsuficiente = cuentaOrigen && Number(monto) > cuentaOrigen.saldo;

  const handleContinuar = (e) => {
    e.preventDefault();
    if (!codservicio) return setValidacion('Seleccione la empresa / servicio.');
    if (!codsuministro.trim()) return 'Ingrese el código de suministro o recibo.';
    if (!origen) return setValidacion('Seleccione la cuenta de ahorro de origen.');
    if (Number(monto) <= 0) return setValidacion('Ingrese un monto válido mayor a cero.');
    if (saldoInsuficiente) return setValidacion('Saldo insuficiente en la cuenta de ahorro.');

    setValidacion(null);
    setPaso('confirm');
  };

  const handleConfirmar = () => {
    setPaso('success');
  };

  const handleNuevo = () => {
    setCodservicio('');
    setCodsuministro('');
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
        <div style={{ fontSize: 11, color: C.textLow, marginBottom: 4 }}>Operaciones › Pago de servicios</div>
        <h1 style={{ fontFamily: C.serif, fontSize: "1.7rem", fontWeight: 400, color: C.textDark, margin: 0 }}>
          Pago de servicios básicos
        </h1>
      </div>

      {/* Contenedor del Formulario */}
      <div style={{
        background: C.white, border: `1px solid ${C.border}`, borderRadius: 14,
        padding: "2rem", maxWidth: 680, boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
      }}>

        {/* PASO 3: COMPROBANTE */}
        {paso === 'success' && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: C.greenFaint, color: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 10px", fontWeight: "bold" }}>✓</div>
              <h2 style={{ fontSize: 18, color: C.textDark, margin: "0 0 4px" }}>Pago de Servicio Exitoso</h2>
              <p style={{ fontSize: 13, color: C.textLow, margin: 0 }}>Comprobante virtual de transacción.</p>
            </div>

            <div style={{ background: C.bgSection, borderRadius: 8, padding: "1rem", marginBottom: "1.5rem" }}>
              {[
                { label: 'Servicio', value: servSeleccionado?.nombre },
                { label: 'Suministro / Recibo', value: codsuministro },
                { label: 'Cuenta debitada', value: origen },
                { label: 'Monto pagado', value: `S/ ${Number(monto).toFixed(2)}` },
                { label: 'N° de operación', value: Math.floor(Math.random() * 900000) + 100000 },
              ].map((item, index) => (
                <div key={index} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "8px 0", borderBottom: index < 4 ? `1px solid ${C.border}` : "none" }}>
                  <span style={{ color: C.textMid }}>{item.label}</span>
                  <span style={{ color: C.textDark, fontWeight: 600 }}>{item.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={handleNuevo} style={{ flex: 1, background: C.bgSection, color: C.textDark, border: "none", padding: "12px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontFamily: C.sans }}>Pagar otro servicio</button>
              <button onClick={() => navigate('/dashboard')} style={{ flex: 1, background: C.green, color: C.white, border: "none", padding: "12px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontFamily: C.sans }}>Ir al inicio</button>
            </div>
          </div>
        )}

        {/* PASO 2: CONFIRMACIÓN */}
        {paso === 'confirm' && (
          <div>
            <h3 style={{ fontSize: 15, color: C.textDark, marginTop: 0, marginBottom: "1.2rem" }}>Confirma la operación antes de proceder</h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.5rem", background: C.bgPage, padding: "1rem", borderRadius: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>Empresa:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{servSeleccionado?.nombre}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>N° Suministro:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{codsuministro}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span style={{ color: C.textLow }}>Cargo a cuenta:</span><span style={{ color: C.textDark, fontWeight: 600 }}>{origen}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, pt: 4, borderTop: `1px solid ${C.border}` }}><span style={{ color: C.textLow, fontWeight: 600 }}>Importe total:</span><span style={{ color: C.greenDark, fontWeight: 700, fontSize: 16 }}>S/ {Number(monto).toFixed(2)}</span></div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setPaso('form')} style={{ flex: 1, background: "transparent", color: C.textMid, border: `1px solid ${C.border}`, padding: "12px", borderRadius: 8, cursor: "pointer" }}>Modificar</button>
              <button onClick={handleConfirmar} style={{ flex: 1, background: C.green, color: C.white, border: "none", padding: "12px", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Confirmar Cargo</button>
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

            {/* Grid de botones de Servicios */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Selecciona la empresa o rubro de servicio</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {servicios.map((s) => {
                  const meta = ICONOS[s.codservicio] || { char: "📄", color: C.textMid, bg: C.bgSection };
                  const esSeleccionado = codservicio === s.codservicio;
                  return (
                    <button
                      type="button"
                      key={s.codservicio}
                      onClick={() => setCodservicio(s.codservicio)}
                      style={{
                        display: "flex", alignItems: "center", gap: 12, padding: "12px",
                        background: C.white, border: esSeleccionado ? `2px solid ${C.green}` : `1px solid ${C.border}`,
                        borderRadius: 10, cursor: "pointer", textAlign: "left", fontFamily: C.sans,
                        boxShadow: esSeleccionado ? "0 4px 12px rgba(61,139,61,0.15)" : "none",
                        transition: "all 0.2s"
                      }}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: meta.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                        {meta.char}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: C.textDark }}>{s.nombre}</span>
                        <span style={{ fontSize: 10, color: C.textLow, fontWeight: 500 }}>{s.codservicio}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs de Suministro y Monto */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 4 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="suministro" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>N° de suministro o recibo</label>
                <input 
                  id="suministro" 
                  type="text"
                  placeholder="Ej. 1234567890"
                  value={codsuministro} 
                  onChange={(e) => setCodsuministro(e.target.value)}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="monto" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Monto a pagar (S/)</label>
                <input 
                  id="monto" 
                  type="number" 
                  min="0.01" 
                  step="0.01"
                  placeholder="0.00" 
                  value={monto} 
                  onChange={(e) => setMonto(e.target.value)}
                  style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, outline: "none" }}
                />
              </div>
            </div>

            {/* Selector de Cuenta de Cargo */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="origen" style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>Cuenta de ahorro origen (Débito)</label>
              <select 
                id="origen"
                value={origen} 
                onChange={(e) => setOrigen(e.target.value)}
                style={{ padding: "11px", borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: C.sans, fontSize: 13, background: C.white }}
              >
                <option value="">— Seleccione una cuenta —</option>
                {cuentas.map((c) => (
                  <option key={c.codcuentaahorro} value={c.codcuentaahorro}>
                    {c.codcuentaahorro} · {c.tipo} · S/ {c.saldo.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>

            {/* Hint de Validaciones de Fondos */}
            {cuentaOrigen && (
              <div style={{ fontSize: 12, color: saldoInsuficiente ? "#dc3545" : C.textLow, marginTop: -4, fontWeight: saldoInsuficiente ? 600 : 400 }}>
                {saldoInsuficiente 
                  ? `❌ Fondos insuficientes (Disponible: S/ ${cuentaOrigen.saldo.toFixed(2)})` 
                  : `✓ Fondos disponibles en cuenta: S/ ${cuentaOrigen.saldo.toFixed(2)}`
                }
              </div>
            )}

            {/* Botón de continuación */}
            <button 
              type="submit" 
              disabled={saldoInsuficiente || !codservicio}
              style={{
                background: (saldoInsuficiente || !codservicio) ? C.textDim : C.green, 
                color: C.white, border: "none", padding: "12px", borderRadius: 8, 
                fontWeight: 600, fontSize: 14, cursor: (saldoInsuficiente || !codservicio) ? "not-allowed" : "pointer",
                marginTop: "0.5rem"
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