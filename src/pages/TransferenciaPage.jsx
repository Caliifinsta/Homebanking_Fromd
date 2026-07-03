import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const C = {
  white:      "#ffffff",
  bgPage:     "#f4f6f4",
  bgSection:  "#eef2ee",
  green:      "#3d8b3d",
  greenDark:  "#2d6e2d",
  greenLight: "#5aad5a",
  greenFaint: "rgba(61,139,61,0.08)",
  greenBorder:"rgba(61,139,61,0.2)",
  teal:       "#17a89e",
  red:        "#e53935",
  redFaint:   "rgba(229,57,53,0.08)",
  textDark:   "#1a1a1a",
  textMid:    "#555555",
  textLow:    "#888888",
  textDim:    "#bbbbbb",
  border:     "#e0e5e0",
  borderMid:  "#cccccc",
  serif: "'Playfair Display', Georgia, serif",
  sans:  "'DM Sans', system-ui, sans-serif",
};

const CUENTAS_DATA = [
  { numero: "CTA0004821", tipo: "Cuenta Corriente", moneda: "S/", saldo: 12480.50 },
  { numero: "AHO0003305", tipo: "Cuenta Ahorros",    moneda: "S/", saldo: 5230.00 },
  { numero: "APR0000703", tipo: "Ahorro Programado", moneda: "S/", saldo: 1750.00 },
];

function Navbar({ onLogout, ocultarSaldos, setOcultarSaldos }) {
  const navigate = useNavigate();
  const active = "operaciones";
  const NAVS = [
    { id:"inicio",      label:"Inicio",      path:"/inicio" },
    { id:"cuentas",     label:"Cuentas",     path:"/cuentas"   },
    { id:"prestamos",   label:"Préstamos",   path:"/prestamos" },
    { id:"operaciones", label:"Operaciones", path:"/operaciones"},
  ];
  return (
    <>
      <div style={{ background:C.greenDark, padding:"0 2.5rem", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <img src="https://interoperabilidad.pe/wp-content/uploads/2024/02/gnb.png" alt="GNB"
          style={{ height:36, objectFit:"contain", filter:"brightness(10)" }} />
        <div style={{ display:"flex", alignItems:"center", gap:"0.8rem" }}>
          
          {/* Toggle Ocultar Importes funcional */}
          <div 
            onClick={() => setOcultarSaldos(!ocultarSaldos)}
            style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.12)", borderRadius:100, padding:"5px 14px", cursor:"pointer", userSelect:"none" }}
          >
            <span style={{ fontSize:14 }}>{ocultarSaldos ? "👁️‍🗨️" : "👁️"}</span>
            <span style={{ fontSize:12, color:"rgba(255,255,255,0.85)", fontWeight:500 }}>
              {ocultarSaldos ? "Mostrar importes" : "Ocultar importes"}
            </span>
            <div style={{ width:32, height:17, borderRadius:100, background: ocultarSaldos ? C.teal : "rgba(255,255,255,0.25)", position:"relative", transition:"background 0.2s" }}>
              <div style={{ width:13, height:13, borderRadius:"50%", background:"#fff", position:"absolute", top:2, left: ocultarSaldos ? 17 : 2, transition:"left 0.2s" }}/>
            </div>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:9, background:"rgba(255,255,255,0.12)", borderRadius:100, padding:"5px 14px 5px 5px", cursor:"pointer" }}>
            <div style={{ width:28, height:28, borderRadius:"50%", background:C.teal, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#fff" }}>D</div>
            <div>
              <div style={{ fontSize:12, color:"#fff", fontWeight:600, lineHeight:1.2 }}>Demo User</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.55)" }}>CLI000007</div>
            </div>
            <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>▾</span>
          </div>
          <button onClick={onLogout} style={{
            background:"rgba(255,255,255,0.12)", color:"#fff",
            border:"1px solid rgba(255,255,255,0.2)", borderRadius:8,
            padding:"7px 16px", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:C.sans,
            display:"flex", alignItems:"center", gap:6, transition:"background 0.2s",
          }}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.22)"}
            onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.12)"}
          >→ Salir</button>
        </div>
      </div>
      <div style={{ background:C.green, padding:"0 2.5rem", display:"flex", gap:2 }}>
        {NAVS.map(n=>(
          <button key={n.id} onClick={()=>navigate(n.path)} style={{
            background:"transparent", border:"none",
            color: active===n.id ? "#fff" : "rgba(255,255,255,0.7)",
            fontWeight: active===n.id ? 700 : 500,
            fontSize:13, padding:"0.75rem 1.2rem",
            cursor:"pointer", fontFamily:C.sans,
            borderBottom: active===n.id ? "3px solid #fff" : "3px solid transparent",
            transition:"all 0.2s",
          }}>{n.label}</button>
        ))}
      </div>
    </>
  );
}

const Alert = ({ tipo = "info", children }) => {
  const palette = {
    info:  { bg: "#e8f1fb", border: "#b8d4ef", text: "#1d5a9c" },
    warn:  { bg: "#fdf3e0", border: "#f0d9a0", text: "#92660b" },
    error: { bg: C.redFaint, border: "rgba(229,57,53,0.25)", text: C.red },
  }[tipo];
  return (
    <div style={{
      background: palette.bg, border: `1px solid ${palette.border}`,
      color: palette.text, borderRadius: 8, padding: "0.7rem 1rem",
      fontSize: 13, marginBottom: "1rem",
    }}>
      {children}
    </div>
  );
};

export default function TransferenciaPage({ onLogout }) {
  const navigate = useNavigate();

  const [paso, setPaso] = useState("form"); 
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [monto, setMonto] = useState("");
  const [validacion, setValidacion] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [ocultarSaldos, setOcultarSaldos] = useState(false);

  const cuentaOrigen = CUENTAS_DATA.find((c) => c.numero === origen);
  const cuentaDestino = CUENTAS_DATA.find((c) => c.numero === destino);
  const simbolo = cuentaOrigen ? cuentaOrigen.moneda : "S/";
  const destinos = useMemo(
    () => CUENTAS_DATA.filter((c) => c.numero !== origen),
    [origen]
  );

  const validar = () => {
    if (!origen || !destino) return "Seleccione la cuenta de origen y destino.";
    if (origen === destino) return "La cuenta de origen y destino no pueden ser la misma.";
    const m = Number(monto);
    if (!m || m <= 0) return "Ingrese un monto válido mayor a cero.";
    if (cuentaOrigen && m > cuentaOrigen.saldo) return "El monto supera el saldo disponible de la cuenta de origen.";
    return null;
  };

  const irAConfirmar = (e) => {
    e.preventDefault();
    const v = validar();
    setValidacion(v);
    if (!v) setPaso("confirm");
  };

  const confirmar = () => {
    setEnviando(true);
    setTimeout(() => {
      setResultado({
        mensaje: "La transferencia se realizó correctamente.",
        cuenta_origen: origen,
        cuenta_destino: destino,
        monto: Number(monto),
        pkoperacion_debito: "OPD" + Math.floor(Math.random() * 900000 + 100000),
        pkoperacion_credito: "OPC" + Math.floor(Math.random() * 900000 + 100000),
      });
      setEnviando(false);
      setPaso("success");
    }, 900);
  };

  const nueva = () => {
    setResultado(null);
    setPaso("form");
    setOrigen("");
    setDestino("");
    setMonto("");
    setValidacion(null);
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bgPage, fontFamily:C.sans }}>
      <Navbar onLogout={onLogout} ocultarSaldos={ocultarSaldos} setOcultarSaldos={setOcultarSaldos} />

      <div style={{ maxWidth:700, margin:"0 auto", padding:"2rem 2.5rem" }}>
        <button onClick={() => navigate("/operaciones")} style={{
          background:"transparent", border:"none", color:C.green,
          fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:C.sans,
          display:"flex", alignItems:"center", gap:6, marginBottom:"1.2rem", padding:0,
        }}>← Volver a Operaciones</button>

        <div style={{ marginBottom:"1.6rem" }}>
          <div style={{ fontSize:11, color:C.textLow, marginBottom:4 }}>Operaciones › Transferencias propias</div>
          <h1 style={{ fontFamily:C.serif, fontSize:"1.7rem", fontWeight:400, color:C.textDark, margin:0 }}>
            Transferencias entre cuentas propias
          </h1>
        </div>

        <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:14, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", overflow:"hidden" }}>
          <div style={{ padding:"1rem 1.4rem", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:18, color:C.green }}>↗</span>
            <span style={{ fontWeight:700, fontSize:15, color:C.textDark }}>Datos de la transferencia</span>
          </div>

          <div style={{ padding:"1.4rem" }}>
            {paso === "success" && resultado ? (
              <div>
                <Alert tipo="info">✓ {resultado.mensaje}</Alert>
                <dl style={{ display:"grid", gridTemplateColumns:"140px 1fr", rowGap:10, fontSize:13, margin:"1rem 0" }}>
                  <dt style={{ color:C.textLow }}>Cuenta origen</dt><dd style={{ margin:0, fontWeight:600 }}>{resultado.cuenta_origen}</dd>
                  <dt style={{ color:C.textLow }}>Cuenta destino</dt><dd style={{ margin:0, fontWeight:600 }}>{resultado.cuenta_destino}</dd>
                  <dt style={{ color:C.textLow }}>Monto</dt><dd style={{ margin:0, fontWeight:700, color:C.green }}>{simbolo} {resultado.monto.toFixed(2)}</dd>
                  <dt style={{ color:C.textLow }}>Op. débito</dt><dd style={{ margin:0 }}>{resultado.pkoperacion_debito}</dd>
                  <dt style={{ color:C.textLow }}>Op. crédito</dt><dd style={{ margin:0 }}>{resultado.pkoperacion_credito}</dd>
                </dl>
                <div style={{ display:"flex", gap:10 }}>
                  <button onClick={nueva} style={{
                    background:"transparent", border:`1.5px solid ${C.border}`, borderRadius:8,
                    padding:"9px 18px", fontSize:13, fontWeight:600, color:C.textMid,
                    cursor:"pointer", fontFamily:C.sans,
                  }}>Nueva transferencia</button>
                  <button onClick={() => navigate("/cuentas")} style={{
                    background:C.green, border:"none", borderRadius:8,
                    padding:"9px 18px", fontSize:13, fontWeight:700, color:"#fff",
                    cursor:"pointer", fontFamily:C.sans,
                  }}>Ver mis cuentas</button>
                </div>
              </div>
            ) : paso === "confirm" ? (
              <div>
                <p style={{ fontSize:13, color:C.textMid, marginTop:0 }}>Revisa los datos antes de confirmar:</p>
                <dl style={{ display:"grid", gridTemplateColumns:"140px 1fr", rowGap:10, fontSize:13, margin:"1rem 0" }}>
                  <dt style={{ color:C.textLow }}>Desde</dt><dd style={{ margin:0, fontWeight:600 }}>{origen} · {cuentaOrigen?.tipo}</dd>
                  <dt style={{ color:C.textLow }}>Hacia</dt><dd style={{ margin:0, fontWeight:600 }}>{destino} · {cuentaDestino?.tipo}</dd>
                  <dt style={{ color:C.textLow }}>Monto</dt><dd style={{ margin:0, fontWeight:700, color:C.green }}>{simbolo} {Number(monto).toFixed(2)}</dd>
                </dl>
                <div style={{ display:"flex", gap:10 }}>
                  <button onClick={() => setPaso("form")} disabled={enviando} style={{
                    background:"transparent", border:`1.5px solid ${C.border}`, borderRadius:8,
                    padding:"9px 18px", fontSize:13, fontWeight:600, color:C.textMid,
                    cursor: enviando ? "not-allowed" : "pointer", fontFamily:C.sans,
                  }}>Volver</button>
                  <button onClick={confirmar} disabled={enviando} style={{
                    background:C.green, border:"none", borderRadius:8,
                    padding:"9px 18px", fontSize:13, fontWeight:700, color:"#fff",
                    cursor: enviando ? "not-allowed" : "pointer", fontFamily:C.sans,
                    opacity: enviando ? 0.7 : 1,
                  }}>{enviando ? "Procesando…" : "✓ Confirmar transferencia"}</button>
                </div>
              </div>
            ) : (
              <form onSubmit={irAConfirmar}>
                {validacion && <Alert tipo="warn">{validacion}</Alert>}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
                  <div>
                    <label style={{ display:"block", fontSize:12, color:C.textMid, fontWeight:600, marginBottom:6 }}>Cuenta de origen</label>
                    <select value={origen} onChange={(e) => { setOrigen(e.target.value); if (e.target.value === destino) setDestino(""); }}
                      style={{ width:"100%", padding:"9px 10px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:13, fontFamily:C.sans, color:C.textDark, background: C.white }}>
                      <option value="">— Seleccione —</option>
                      {CUENTAS_DATA.map((c) => (
                        <option key={c.numero} value={c.numero}>
                          {c.numero} · {c.tipo} {ocultarSaldos ? "· S/ ••••" : `· ${c.moneda} ${c.saldo.toFixed(2)}`}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display:"block", fontSize:12, color:C.textMid, fontWeight:600, marginBottom:6 }}>Cuenta de destino</label>
                    <select value={destino} onChange={(e) => setDestino(e.target.value)} disabled={!origen}
                      style={{ width:"100%", padding:"9px 10px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:13, fontFamily:C.sans, color:C.textDark, opacity: !origen ? 0.6 : 1, background: C.white }}>
                      <option value="">— Seleccione —</option>
                      {destinos.map((c) => (
                        <option key={c.numero} value={c.numero}>{c.numero} · {c.tipo}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {cuentaOrigen && !ocultarSaldos && (
                  <p style={{ fontSize:12, color:C.textLow, marginTop:-4, marginBottom:"1rem" }}>
                    Saldo disponible en origen: <strong style={{ color:C.green }}>{simbolo} {cuentaOrigen.saldo.toFixed(2)}</strong>
                  </p>
                )}

                <div style={{ marginBottom:"1.4rem" }}>
                  <label style={{ display:"block", fontSize:12, color:C.textMid, fontWeight:600, marginBottom:6 }}>Monto a transferir ({simbolo})</label>
                  <input type="number" min="0.01" step="0.01" placeholder="0.00" value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    style={{ width:"100%", padding:"9px 10px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:13, fontFamily:C.sans, outline: "none" }} />
                </div>

                <button type="submit" style={{
                  background:C.green, border:"none", borderRadius:8,
                  padding:"10px 20px", fontSize:13, fontWeight:700, color:"#fff",
                  cursor:"pointer", fontFamily:C.sans,
                  display:"flex", alignItems:"center", gap:6,
                }}>Continuar →</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}