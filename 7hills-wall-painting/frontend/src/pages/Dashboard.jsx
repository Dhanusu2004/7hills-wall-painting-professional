import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../context/AuthContext.jsx";
import AdminLayout from "../components/AdminLayout.jsx";

export default function Dashboard() {
  
  const [stats, setStats] = useState({ enquiries: 0, machines: 0, recent: [] });
  useEffect(() => { Promise.all([api.get("/api/enquiries"), api.get("/api/machines")]).then(([e,m]) => setStats({ enquiries:e.data.length, machines:m.data.length, recent:e.data.slice(0,5) })).catch(() => {}); }, []);
  return <AdminLayout title="Overview">
    <div className="welcome-banner"><div><p>Good to see you</p><h2>Manage your 7Hills business</h2><span>Keep your products and customer enquiries up to date.</span></div><Link to="/dashboard/machines" className="primary-btn">Manage machines</Link></div>
    <div className="stats-grid"><article className="stat-card"><span>Total enquiries</span><strong>{stats.enquiries}</strong><small>Customer messages received</small></article><article className="stat-card"><span>Active machines</span><strong>{stats.machines}</strong><small>Products in your catalogue</small></article><article className="stat-card"><span>Brand</span><strong>7Hills</strong><small>Wall painting solutions</small></article></div>
    <section className="admin-panel"><div className="panel-heading"><h2>Recent enquiries</h2><Link to="/dashboard/enquiries">View all →</Link></div>
      <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Phone</th><th>Message</th><th>Date</th></tr></thead><tbody>{stats.recent.map(x=><tr key={x._id}><td>{x.name}</td><td>{x.phone}</td><td>{x.message || "—"}</td><td>{new Date(x.createdAt).toLocaleDateString()}</td></tr>)}{!stats.recent.length&&<tr><td colSpan="4">No enquiries received yet.</td></tr>}</tbody></table></div>
    </section>
  </AdminLayout>;
}
