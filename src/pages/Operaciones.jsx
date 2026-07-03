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
  textDark:   "#1a1a1a",
  textMid:    "#555555",
  textLow:    "#888888",
  textDim:    "#bbbbbb",
  border:     "#e0e5e0",
  sans:  "'DM Sans', system-ui, sans-serif",
  serif: "'Playfair Display', Georgia, serif",
};

// Se agregó el campo 'path' a cada operación para el enrutamiento
const OPERACIONES_DATA = [
  {
    icon:"↗",
    color:C.green,
    bg:C.greenFaint,
    titulo:"Transferencias propias",
    desc:"Mueve dinero entre tus cuentas de ahorro al instante.",
    path:"/transferencia", // Redirecciona a la nueva página de transferencias
  },
  { 
    icon:"$",
    color:C.teal,
    bg:"rgba(23,168,158,0.08)",
    titulo:"Pago de crédito",
    desc:"Paga la cuota de tu préstamo debitando una cuenta de ahorro.",
    path:"/pago-credito", // Conservar o asignar la ruta que gustes luego
  },
  {
    icon:"≡",
    color:"#7b5ea7",
    bg:"rgba(123,94,167,0.08)",
    titulo:"Pago de servicios",
    desc:"Paga luz, agua, telefonía y más desde tu cuenta.",
    path:"/pago-servicios",
  },
  {
    icon:"↑",
    color:"#e87d1e",
    bg:"rgba(232,125,30,0.08)",
    titulo:"Solicitar préstamo",
    desc:"Pide tu crédito de consumo o microempresa 100% en línea.",
    path:"/solicitar-credito", // Redirecciona a la nueva página de crédito digital
  },
];

function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const active = "operaciones";
  const NAVS = [
    { id:"inicio",      label:"Inicio",      path:"/dashboard"  }, // Ajustado de /dashboard a /inicio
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

export default function Operaciones({ onLogout }) {
  const navigate = useNavigate(); // Hook instanciado en el componente principal

  return (
    <div style={{ minHeight:"100vh", background:C.bgPage, fontFamily:C.sans }}>
      <Navbar onLogout={onLogout} />

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"2rem 2.5rem" }}>
        {/* Breadcrumb + título */}
        <div style={{ marginBottom:"2rem" }}>
          <div style={{ fontSize:11, color:C.textLow, marginBottom:4 }}>Operaciones › Selecciona una operación</div>
          <h1 style={{ fontFamily:C.serif, fontSize:"1.7rem", fontWeight:400, color:C.textDark, margin:0 }}>
            Operaciones en línea
          </h1>
        </div>

        {/* Grid 2×2 */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, maxWidth:860 }}>
          {OPERACIONES_DATA.map(op=>(
            <button 
              key={op.titulo} 
              onClick={() => navigate(op.path)} // Ejecuta la navegación dinámica al hacer click
              style={{
                background:C.white, border:`1px solid ${C.border}`,
                borderRadius:14, padding:"1.5rem 1.6rem",
                display:"flex", alignItems:"center", gap:16,
                cursor:"pointer", fontFamily:C.sans, textAlign:"left",
                boxShadow:"0 1px 6px rgba(0,0,0,0.05)",
                width: "100%", // Asegura que use bien el espacio de la grilla
                transition:"all 0.2s",
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.transform="translateY(-3px)";
                e.currentTarget.style.boxShadow="0 10px 28px rgba(0,0,0,0.1)";
                e.currentTarget.style.borderColor=op.color+"55";
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.transform="none";
                e.currentTarget.style.boxShadow="0 1px 6px rgba(0,0,0,0.05)";
                e.currentTarget.style.borderColor=C.border;
              }}
            >
              {/* Icono */}
              <div style={{
                width:54, height:54, borderRadius:13, flexShrink:0,
                background:op.bg, border:`1px solid ${op.color}30`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:22, color:op.color, fontWeight:800,
              }}>{op.icon}</div>

              {/* Texto */}
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:700, color:C.textDark, marginBottom:5 }}>{op.titulo}</div>
                <div style={{ fontSize:12, color:C.textLow, lineHeight:1.55 }}>{op.desc}</div>
              </div>

              {/* Flecha */}
              <span style={{ color:C.textDim, fontSize:22, flexShrink:0 }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}