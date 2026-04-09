import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateContent from "./pages/CreateContent";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminContent from "./pages/AdminContent";
import AdminSubs from "./pages/AdminSubs";
import Sidebar from "./components/Sidebar";
import "./App.css";

function Layout() {
  const location = useLocation();
  const token = localStorage.getItem("token");

  const isLogin = location.pathname === "/";

 
  if (!token && !isLogin) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

 
  if (isLogin) {
    return (
      <Routes>
        <Route path="/" element={<Login />} />
      </Routes>
    );
  }

  
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateContent />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/subscriptions" element={<AdminSubs />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;