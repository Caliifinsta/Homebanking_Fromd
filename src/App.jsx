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

function AppContent() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState("");
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    navigate("/success");
    // ★ QUITAMOS el setTimeout de aquí — SuccessMessage.jsx
    // ya tiene su propio useEffect que navega a /dashboard
    // Tener los dos a la vez causaba el error removeChild
  };

  const handleLoginError = (msg) => {
    setLoginError(msg);
    navigate("/error");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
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

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}