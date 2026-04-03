import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from "./pages/Login"
import Entry from "./pages/Entry"
import Exit from "./pages/Exit"
import Dashboard from "./pages/Dashboard"
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import RoleBasedRoute from "./pages/RoleBasedRoute";
import ProtectedRoute from "./pages/ProtectedRoute";
function App() {
  
useEffect(() => {
    const checkTokenExpiry = () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const decoded = jwtDecode(token);

        // ⏰ Check expiry
        if (decoded.exp * 1000 < Date.now()) {
          console.log("Token expired (proactive)");

          localStorage.clear();
          window.location.href = "/";
        }
      } catch (err) {
        console.log("Invalid token",err);
        localStorage.clear();
        window.location.href = "/";
      }
    };

    // run once on app load
    checkTokenExpiry();

    // 🔁 run every 30 sec (IMPORTANT)
    const interval = setInterval(checkTokenExpiry, 30000);

    return () => clearInterval(interval);

  }, []);

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/entry" element={<ProtectedRoute><Entry /></ProtectedRoute>} />
        <Route path="/exit" element={<ProtectedRoute><Exit /></ProtectedRoute>} />
        <Route path="/admin" element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRole="ADMIN">
                <Dashboard />
              </RoleBasedRoute>
            </ProtectedRoute>
          }/>
      </Routes>
    </BrowserRouter>
  
    </>
  )
}

export default App
