import { NavLink, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Mail, LogOut, ExternalLink } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLayout({ title, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/login"); }
  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <Link to="/" className="admin-brand">7HILLS<span>ADMIN</span></Link>
      <p className="sidebar-caption">WORKSPACE</p>
      <NavLink end to="/dashboard"><LayoutDashboard size={18}/> Overview</NavLink>
      <NavLink to="/dashboard/machines"><Package size={18}/> Machines</NavLink>
      <NavLink to="/dashboard/enquiries"><Mail size={18}/> Enquiries</NavLink>
      <div className="sidebar-bottom"><p>{user?.email}</p><Link to="/"><ExternalLink size={16}/> View website</Link><button onClick={signOut}><LogOut size={16}/> Sign out</button></div>
    </aside>
    <main className="admin-content"><div className="admin-topbar"><div><p className="eyebrow">7HILLS MANAGEMENT</p><h1>{title}</h1></div><span className="admin-avatar">7H</span></div>{children}</main>
  </div>;
}
