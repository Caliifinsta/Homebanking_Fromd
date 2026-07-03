import { useState } from "react";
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
  {
    tipo: "Cuenta Corriente", numero: "CTA0004821",
    subtipo: "Cuenta Corriente · Soles · TEA 1.50%",
    saldo: "S/ 12,480.50", estado: "Activa",
    gradient: [C.greenDark, C.green],
  },
  {
    tipo: "Cuenta Ahorros", numero: "AHO0003305",
    subtipo: "Ahorro Corriente · Soles · TEA 2.14%",
    saldo: "S/ 5,230.00", estado: "Activa",
    gradient: ["#1a5c8a", "#1d7ab8"],
  },
  {
    tipo: "Ahorro Programado", numero: "APR0000703",
    subtipo: "Ahorro Programado · Soles · TEA 0.79%",
    saldo: "S/ 1,750.00", estado: "Activa",
    gradient: ["#6a3d8a", "#8a5ab8"],
  },
];

const MOVIMIENTOS = [
  { desc:"Transferencia recibida — Juan P.",   monto:"+S/ 500.00",   fecha:"17 May 2026", tipo:"entrada" },
  { desc:"Pago Claro Perú",                    monto:"-S/ 89.90",    fecha:"16 May 2026", tipo:"salida"  },
  { desc:"Compra supermercado Wong",            monto:"-S/ 245.30",   fecha:"15 May 2026", tipo:"salida"  },
  { desc:"Abono sueldo",                        monto:"+S/ 3,200.00", fecha:"14 May 2026", tipo:"entrada" },
  { desc:"Retiro cajero BCP",                   monto:"-S/ 400.00",   fecha:"13 May 2026", tipo:"salida"  },
  { desc:"Transferencia enviada — María L.",    monto:"-S/ 150.00",   fecha:"12 May 2026", tipo:"salida"  },
];

const Badge = ({ label, color = C.green }) => (
  <span style={{
    display:"inline-flex", alignItems:"center", gap:5,
    background:`${color}18`, color,
    border:`1px solid ${color}35`,
    borderRadius:100, padding:"3px 10px",
    fontSize:11, fontWeight:600,
  }}>
    <span style={{ width:5, height:5, borderRadius:"50%", background:color, display:"inline-block" }}/>
    {label}
  </span>
);

function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const active = "cuentas"; // Define cuál pestaña se ilumina en esta página
  const NAVS = [
    { id:"inicio",      label:"Inicio",      path:"/dashboard" }, // Ajustado para ir al panel principal
    { id:"cuentas",     label:"Cuentas",     path:"/cuentas"   },
    { id:"prestamos",   label:"Préstamos",   path:"/prestamos" },
    { id:"operaciones", label:"Operaciones", path:"/operaciones"},
  ];
  return (
    <>
      {/* Barra Verde Oscuro con el Logo e Información del Usuario */}
      <div style={{ background:C.greenDark, padding:"0 2.5rem", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        {/* Título de marca estilo Texto igual al Dashboard */}
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: -0.3, color: "#fff" }}>
            BANCO <span style={{ color: "#b8f0b8" }}>GNB</span>
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.5, color: "rgba(255,255,255,0.75)" }}>
            PERÚ
          </span>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:"0.8rem" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.12)", borderRadius:100, padding:"5px 14px", cursor:"pointer" }}>
            <span style={{ fontSize:14 }}>👁</span>
            <span style={{ fontSize:12, color:"rgba(255,255,255,0.85)", fontWeight:500 }}>Ocultar importes</span>
            <div style={{ width:32, height:17, borderRadius:100, background:"rgba(255,255,255,0.25)", position:"relative" }}>
              <div style={{ width:13, height:13, borderRadius:"50%", background:"#fff", position:"absolute", top:2, left:2 }}/>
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

      {/* Menú Verde con las opciones de navegación inferiores */}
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
export default function Cuentas({ onLogout }) {
  const [cuentaActiva, setCuentaActiva] = useState(null);

  return (
    <div style={{ minHeight:"100vh", background:C.bgPage, fontFamily:C.sans }}>
      <Navbar onLogout={onLogout} />

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"2rem 2.5rem" }}>
        {/* Breadcrumb + título */}
        <div style={{ marginBottom:"1.6rem" }}>
          <div style={{ fontSize:11, color:C.textLow, marginBottom:4 }}>Cuentas › Mis productos</div>
          <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between" }}>
            <h1 style={{ fontFamily:C.serif, fontSize:"1.7rem", fontWeight:400, color:C.textDark, margin:0 }}>Cuentas de Ahorro</h1>
            <button style={{
              background:"transparent", border:`1.5px solid ${C.border}`,
              borderRadius:8, padding:"7px 16px", fontSize:12, fontWeight:600,
              color:C.textMid, cursor:"pointer", fontFamily:C.sans,
              display:"flex", alignItems:"center", gap:6, transition:"all 0.2s",
            }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.green;e.currentTarget.style.color=C.green;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.textMid;}}
            >↻ Actualizar</button>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:"1.5rem" }}>
          {/* Tabla principal */}
          <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:14, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", overflow:"hidden" }}>
            {/* Header */}
            <div style={{ padding:"1rem 1.4rem", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:18 }}>🏦</span>
              <span style={{ fontWeight:700, fontSize:15, color:C.textDark }}>Cuentas</span>
            </div>

            {/* Filas */}
            {CUENTAS_DATA.map((c, i) => (
              <div key={c.numero}>
                <div style={{
                  padding:"1.1rem 1.4rem",
                  borderBottom:`1px solid ${C.border}`,
                  display:"flex", alignItems:"center", gap:14,
                  background: cuentaActiva===i ? C.greenFaint : "transparent",
                  transition:"background 0.15s", cursor:"pointer",
                }}
                  onMouseEnter={e=>{ if(cuentaActiva!==i) e.currentTarget.style.background=C.greenFaint; }}
                  onMouseLeave={e=>{ if(cuentaActiva!==i) e.currentTarget.style.background="transparent"; }}
                >
                  <div style={{ width:40, height:40, borderRadius:10, background:C.greenFaint, border:`1px solid ${C.greenBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>🐷</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:14, color:C.textDark }}>{c.numero}</div>
                    <div style={{ fontSize:12, color:C.textLow, marginTop:2 }}>{c.subtipo}</div>
                  </div>
                  <div style={{ textAlign:"right", marginRight:12 }}>
                    <div style={{ fontWeight:800, fontSize:15, color:C.textDark }}>{c.saldo}</div>
                    <div style={{ marginTop:4 }}><Badge label={c.estado} /></div>
                  </div>
                  <div style={{ display:"flex", gap:8, flexShrink:0 }}>
                    <button onClick={()=>setCuentaActiva(cuentaActiva===i ? null : i)} style={{
                      background: cuentaActiva===i ? C.green : "transparent",
                      color: cuentaActiva===i ? "#fff" : C.green,
                      border:`1.5px solid ${C.green}`, borderRadius:7,
                      padding:"6px 14px", fontSize:12, fontWeight:600,
                      cursor:"pointer", fontFamily:C.sans, transition:"all 0.2s",
                      display:"flex", alignItems:"center", gap:5,
                    }}>≡ Movimientos</button>
                    <button style={{
                      background:"transparent", color:C.textMid,
                      border:`1.5px solid ${C.border}`, borderRadius:7,
                      padding:"6px 14px", fontSize:12, fontWeight:600,
                      cursor:"pointer", fontFamily:C.sans,
                    }}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor=C.green;e.currentTarget.style.color=C.green;}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.textMid;}}
                    >Ver detalle ▾</button>
                  </div>
                </div>

                {/* Movimientos expandidos */}
                {cuentaActiva===i && (
                  <div style={{ borderBottom:`1px solid ${C.border}`, background:"#fafcfa" }}>
                    <div style={{ padding:"0.7rem 1.4rem", background:C.greenFaint, borderBottom:`1px solid ${C.greenBorder}` }}>
                      <span style={{ fontSize:11, color:C.green, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>
                        Últimos movimientos — {c.numero}
                      </span>
                    </div>
                    {MOVIMIENTOS.map((m, mi) => (
                      <div key={mi} style={{
                        display:"flex", justifyContent:"space-between", alignItems:"center",
                        padding:"10px 1.4rem",
                        borderBottom: mi < MOVIMIENTOS.length-1 ? `1px solid ${C.border}` : "none",
                      }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{
                            width:32, height:32, borderRadius:"50%",
                            background: m.tipo==="entrada" ? C.greenFaint : C.redFaint,
                            border:`1px solid ${m.tipo==="entrada" ? C.greenBorder : "rgba(229,57,53,0.2)"}`,
                            display:"flex", alignItems:"center", justifyContent:"center",
                            fontSize:13, color: m.tipo==="entrada" ? C.green : C.red, fontWeight:700,
                          }}>{m.tipo==="entrada" ? "↑" : "↓"}</div>
                          <div>
                            <div style={{ fontSize:12, fontWeight:600, color:C.textDark }}>{m.desc}</div>
                            <div style={{ fontSize:11, color:C.textDim }}>{m.fecha}</div>
                          </div>
                        </div>
                        <div style={{ fontSize:13, fontWeight:700, color: m.tipo==="entrada" ? C.green : C.red }}>{m.monto}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Saldo total */}
            <div style={{
              padding:"1rem 1.4rem",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              background:C.bgSection,
            }}>
              <span style={{ fontSize:13, color:C.textMid, fontWeight:500 }}>Saldo disponible total</span>
              <span style={{ fontSize:17, fontWeight:800, color:C.green }}>S/ 19,460.50</span>
            </div>
          </div>

          {/* Panel operaciones */}
          <div>
            <div style={{ background:C.green, borderRadius:"12px 12px 0 0", padding:"0.9rem 1.2rem" }}>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.9)", fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>Operaciones</span>
            </div>
            {[
              { icon:"↗", label:"Transferencias propias" },
              { icon:"$", label:"Pago de crédito" },
              { icon:"≡", label:"Pago de servicios" },
            ].map((op, i, arr) => (
              <div key={op.label} style={{
                background:C.white,
                border:`1px solid ${C.border}`,
                borderTop:"none",
                borderRadius: i===arr.length-1 ? "0 0 12px 12px" : 0,
              }}>
                <button style={{
                  width:"100%", background:"transparent", border:"none",
                  padding:"1rem 1.2rem", cursor:"pointer",
                  display:"flex", alignItems:"center", justifyContent:"space-between",
                  fontFamily:C.sans, transition:"background 0.15s",
                }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.greenFaint}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                >
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:32, height:32, borderRadius:8, background:C.greenFaint, border:`1px solid ${C.greenBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:C.green, fontWeight:700 }}>{op.icon}</div>
                    <span style={{ fontSize:13, fontWeight:600, color:C.textDark }}>{op.label}</span>
                  </div>
                  <span style={{ color:C.textDim, fontSize:18 }}>›</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}