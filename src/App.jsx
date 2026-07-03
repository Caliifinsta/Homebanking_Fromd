import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import BancaInternet from "./pages/Bancainternet";
import SuccessMessage from "./pages/Successmessage";
import ErrorMessage from "./pages/Errormessage";
import Dashboard from "./pages/Dashboard";
import Cuentas from "./pages/Cuentas";
import Prestamos from "./pages/Prestamos";
import Operaciones from "./pages/Operaciones";
import PagoCreditoPage from "./pages/PagoCreditoPage";
import PagoServiciosPage from "./pages/PagoServiciosPage";
import SolicitarCreditoPage from "./pages/SolicitarCreditoPage";
import TransferenciaPage from "./pages/TransferenciaPage";

// 1. Componente interno que contiene toda tu lógica de navegación
function AppContent() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState("");
  const [user, setUser] = useState(null);

  // Maneja el éxito del login usando los datos que devuelva tu API de Python
  const handleLoginSuccess = (userData) => {
    setUser(userData); // Guardamos el usuario en el estado de React si se necesita
    navigate("/success");
    setTimeout(() => navigate("/dashboard"), 2200);
  };

  const handleLoginError = (msg) => {
    setLoginError(msg);
    navigate("/error");
  };

  // Cierre de sesión eliminando el token JWT guardado en el navegador
  const handleLogout = () => {
    localStorage.removeItem("token"); // Borra el token JWT de Python
    localStorage.removeItem("user");  // Borra los datos del usuario local si existían
    setUser(null);
    navigate("/");
  };

  return (
    <Routes>
      <Route 
        path="/" 
        element={<Home onGoToBanca={() => navigate("/banca-internet")} />} 
      />
      
      <Route path="/cuentas" element={<Cuentas onLogout={handleLogout} />} />
      <Route path="/prestamos" element={<Prestamos onLogout={handleLogout} />} />
      <Route path="/operaciones" element={<Operaciones onLogout={handleLogout} />} />

      <Route path="/pago-credito" element={<PagoCreditoPage onLogout={handleLogout} />} />
      <Route path="/pago-servicios" element={<PagoServiciosPage onLogout={handleLogout} />} />
      <Route path="/solicitar-credito" element={<SolicitarCreditoPage onLogout={handleLogout} />} />
      <Route path="/transferencia" element={<TransferenciaPage onLogout={handleLogout} />} />

      <Route 
        path="/banca-internet" 
        element={
          <BancaInternet
            onLoginSuccess={handleLoginSuccess}
            onLoginError={handleLoginError}
            onGoHome={() => navigate("/")}
          />
        } 
      />
      
      <Route 
        path="/error" 
        element={
          <ErrorMessage
            message={loginError}
            onRetry={() => navigate("/banca-internet")}
          />
        } 
      />
      
      <Route 
        path="/success" 
        element={<SuccessMessage />} 
      />
      
      <Route 
        path="/dashboard" 
        element={<Dashboard user={user} onLogout={handleLogout} />} 
      />
    </Routes>
  );
}

// 2. Componente principal exportado que envuelve todo en el Router
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}