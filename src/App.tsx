import { Route, Routes } from "react-router-dom";
import PortfolioPage from "./pages/PortfolioPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { getCurrentAdmin } from "./api";

function App() {
  const admin = getCurrentAdmin();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-50">
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard admin={admin} />} />
      </Routes>
    </div>
  );
}

export default App;

