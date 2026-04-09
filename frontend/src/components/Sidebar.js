import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Sidebar() {
    const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/");
};
  return (
    <div className="sidebar">
      <h2>My SaaS</h2>
      
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/create">Create</Link>
      <Link to="/admin">Admin</Link>
      <Link to="/admin/users">Users</Link>
      <Link to="/admin/content">Content</Link>
      <Link to="/admin/subscriptions">Subscriptions</Link>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Sidebar;