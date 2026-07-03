import { useState } from "react";
import { useNavigate } from "react-router-dom";

const C = {
  white:      "#ffffff",
  bgPage:     "#f4f6f4",
  bgSection:  "#eef2ee",
  green:      "#3d8b3d",
  greenDark:  "#2d6e2d",
  greenFaint: "rgba(61,139,61,0.08)",
  greenBorder:"rgba(61,139,61,0.2)",
  teal:       "#17a89e",
  red:        "#e53935",
  orange:     "#e87d1e",
  textDark:   "#1a1a1a",
  textMid:    "#555555",
  textLow:    "#888888",
  textDim:    "#bbbbbb",
  border:     "#e0e5e0",
  sans:  "'DM Sans', system-ui, sans-serif",
  serif: "'Playfair Display', Georgia, serif",
};

const PRESTAMOS_DATA = [
  {
    numero:"CRED0000006", tipo:"CONSUMO",
    desembolso:"09/09/2024",
    saldoCapital:"S/ 3,116.36",
    pagoPendiente:"S/ 3,116.36",
    diasAtraso:0, calificacion:"Normal",
  },
  {
    numero:"CRED0000012", tipo:"HIPOTECARIO",
    desembolso:"15/03/2023",
    saldoCapital:"S/ 87,500.00",
    pagoPendiente:"S/ 1,450.00",
    diasAtraso:0, calificacion:"Normal",
  },
];

const CUOTAS = [
  { n:1, fecha:"09/10/2024", capital:"S/ 250.00", interes:"S/ 28.50", total:"S/ 278.50", estado:"Pagada"    },
  { n:2, fecha:"09/11/2024", capital:"S/ 252.00", interes:"S/ 26.50", total:"S/ 278.50", estado:"Pagada"    },
  { n:3, fecha:"09/12/2024", capital:"S/ 254.00", interes:"S/ 24.50", total:"S/ 278.50", estado:"Pagada"    },
  { n:4, fecha:"09/01/2025", capital:"S/ 256.00", interes:"S/ 22.50", total:"S/ 278.50", estado:"Pendiente" },
  { n:5, fecha:"09/02/2025", capital:"S/ 258.00", interes:"S/ 20.50", total:"S/ 278.50", estado:"Pendiente" },
  { n:6, fecha:"09/03/2025", capital:"S/ 260.00", interes:"S/ 18.50", total:"S/ 278.50", estado:"Pendiente" },
];

const Badge = ({ label, color = C.green }) => (
  <span style={{
    display:"inline-flex", alignItems:"center", gap:5,
    background:`${color}18`, color, border:`1px solid ${color}35`,
    borderRadius:100, padding:"3px 10px", fontSize:11, fontWeight:600,
  }}>
    <span style={{ width:5, height:5, borderRadius:"50%", background:color, display:"inline-block" }}/>
    {label}
  </span>
);

function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const active = "prestamos";
  const NAVS = [
    { id:"inicio",      label:"Inicio",      path:"/dashboard"  },
    { id:"cuentas",     label:"Cuentas",     path:"/cuentas"    },
    { id:"prestamos",   label:"Préstamos",   path:"/prestamos"  },
    { id:"operaciones", label:"Operaciones", path:"/operaciones" },
  ];
  return (
    <>
      <div style={{ background:C.greenDark, padding:"0 2.5rem", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <img src="https://interoperabilidad.pe/wp-content/uploads/2024/02/gnb.png" alt="GNB"
          style={{ height:36, objectFit:"contain", filter:"brightness(10)" }} />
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
            padding:"7px 16px", fontSize:12, fontWeight:600,
            cursor:"pointer", fontFamily:C.sans, display:"flex", alignItems:"center", gap:6,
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

export default function Prestamos({ onLogout }) {
  const [cuotasAbiertas, setCuotasAbiertas] = useState(null);

  return (
    <div style={{ minHeight:"100vh", background:C.bgPage, fontFamily:C.sans }}>
      <Navbar onLogout={onLogout} />

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"2rem 2.5rem" }}>
        <div style={{ marginBottom:"1.6rem" }}>
          <div style={{ fontSize:11, color:C.textLow, marginBottom:4 }}>Préstamos › Mis productos</div>
          <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between" }}>
            <h1 style={{ fontFamily:C.serif, fontSize:"1.7rem", fontWeight:400, color:C.textDark, margin:0 }}>Préstamos</h1>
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
          {/* Tabla */}
          <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:14, boxShadow:"0 1px 6px rgba(0,0,0,0.05)", overflow:"hidden" }}>
            <div style={{ padding:"1rem 1.4rem", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:18 }}>💳</span>
              <span style={{ fontWeight:700, fontSize:15, color:C.textDark }}>Mis créditos</span>
            </div>

            {/* Cabecera columnas */}
            <div style={{
              padding:"0.6rem 1.4rem", background:C.bgSection,
              display:"grid", gridTemplateColumns:"1.8fr 1fr 1fr 1fr 0.7fr 1fr 100px",
              gap:"0.8rem", borderBottom:`1px solid ${C.border}`,
            }}>
              {["Tipo y número","Desembolso","Saldo capital","Pago pendiente","Días atraso","Calificación",""].map(h=>(
                <span key={h} style={{ fontSize:11, color:C.textLow, fontWeight:600 }}>{h}</span>
              ))}
            </div>

            {/* Filas */}
            {PRESTAMOS_DATA.map((p, i)=>(
              <div key={p.numero}>
                <div style={{
                  padding:"1rem 1.4rem",
                  display:"grid", gridTemplateColumns:"1.8fr 1fr 1fr 1fr 0.7fr 1fr 100px",
                  gap:"0.8rem", alignItems:"center",
                  borderBottom:`1px solid ${C.border}`,
                  background: cuotasAbiertas===i ? C.greenFaint : "transparent",
                  transition:"background 0.15s",
                }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13, color:C.textDark }}>{p.numero}</div>
                    <div style={{ fontSize:11, color:C.textLow, marginTop:2 }}>{p.tipo}</div>
                  </div>
                  <span style={{ fontSize:13, color:C.textMid }}>{p.desembolso}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:C.textDark }}>{p.saldoCapital}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:C.textDark }}>{p.pagoPendiente}</span>
                  <span style={{ fontSize:13, color:C.textMid, textAlign:"center" }}>{p.diasAtraso}</span>
                  <Badge label={p.calificacion} color={C.green} />
                  <button onClick={()=>setCuotasAbiertas(cuotasAbiertas===i ? null : i)} style={{
                    background: cuotasAbiertas===i ? C.green : "transparent",
                    color: cuotasAbiertas===i ? "#fff" : C.green,
                    border:`1.5px solid ${C.green}`, borderRadius:7,
                    padding:"6px 10px", fontSize:11, fontWeight:600,
                    cursor:"pointer", fontFamily:C.sans, transition:"all 0.2s",
                    whiteSpace:"nowrap", display:"flex", alignItems:"center", gap:4,
                  }}>≡ Ver cuotas</button>
                </div>

                {/* Cuotas expandidas */}
                {cuotasAbiertas===i && (
                  <div style={{ background:"#fafcfa", borderBottom:`1px solid ${C.border}` }}>
                    <div style={{ padding:"0.7rem 1.4rem", background:C.greenFaint, borderBottom:`1px solid ${C.greenBorder}` }}>
                      <span style={{ fontSize:11, color:C.green, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>
                        Cronograma de cuotas — {p.numero}
                      </span>
                    </div>
                    {/* Header cuotas */}
                    <div style={{ padding:"0.5rem 1.4rem", display:"grid", gridTemplateColumns:"0.5fr 1fr 1fr 1fr 1fr 1fr", gap:"0.8rem", borderBottom:`1px solid ${C.border}`, background:C.bgSection }}>
                      {["N°","Fecha venc.","Capital","Interés","Total cuota","Estado"].map(h=>(
                        <span key={h} style={{ fontSize:11, color:C.textLow, fontWeight:600 }}>{h}</span>
                      ))}
                    </div>
                    {CUOTAS.map(q=>(
                      <div key={q.n} style={{
                        padding:"0.65rem 1.4rem",
                        display:"grid", gridTemplateColumns:"0.5fr 1fr 1fr 1fr 1fr 1fr",
                        gap:"0.8rem", alignItems:"center",
                        borderBottom:`1px solid rgba(224,229,224,0.6)`,
                      }}>
                        <span style={{ fontSize:12, color:C.textMid, fontWeight:600 }}>{q.n}</span>
                        <span style={{ fontSize:12, color:C.textMid }}>{q.fecha}</span>
                        <span style={{ fontSize:12, color:C.textDark }}>{q.capital}</span>
                        <span style={{ fontSize:12, color:C.textDark }}>{q.interes}</span>
                        <span style={{ fontSize:12, fontWeight:700, color:C.textDark }}>{q.total}</span>
                        <Badge label={q.estado} color={q.estado==="Pagada" ? C.green : C.orange} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Total */}
            <div style={{
              padding:"1rem 1.4rem",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              background:C.bgSection,
            }}>
              <span style={{ fontSize:13, color:C.textMid, fontWeight:500 }}>Saldo pendiente total</span>
              <span style={{ fontSize:17, fontWeight:800, color:C.red }}>S/ 90,616.36</span>
            </div>
          </div>

          {/* Panel operaciones */}
          <div>
            <div style={{ background:C.green, borderRadius:"12px 12px 0 0", padding:"0.9rem 1.2rem" }}>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.9)", fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>Operaciones</span>
            </div>
            {[
              { icon:"$", label:"Pago de crédito" },
              { icon:"↑", label:"Solicitar préstamo" },
            ].map((op, i, arr) => (
              <div key={op.label} style={{
                background:C.white, border:`1px solid ${C.border}`, borderTop:"none",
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