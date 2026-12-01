import { useEffect, useState } from "react";
import { api } from "../context/AuthContext.jsx";
import AdminLayout from "../components/AdminLayout.jsx";

export default function Enquiries(){
 const [items,setItems]=useState([]);const [error,setError]=useState("");
 async function load(){try{const r=await api.get("/api/enquiries");setItems(r.data);}catch{setError("Could not load enquiries.");}}
 useEffect(()=>{load();},[]);
 async function remove(id){if(!window.confirm("Delete this enquiry?"))return;try{await api.delete(`/api/enquiries/${id}`);load();}catch{setError("Could not delete enquiry.");}}
 return <AdminLayout title="Customer enquiries"><section className="admin-panel"><div className="panel-heading"><h2>All enquiries ({items.length})</h2><button className="text-button" onClick={load}>Refresh</button></div>{error&&<p className="error-message">{error}</p>}<div className="table-wrap"><table><thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Message</th><th>Received</th><th>Action</th></tr></thead><tbody>{items.map(x=><tr key={x._id}><td>{x.name}</td><td>{x.phone}</td><td>{x.email||"—"}</td><td>{x.message||"—"}</td><td>{new Date(x.createdAt).toLocaleString()}</td><td><button className="danger-button" onClick={()=>remove(x._id)}>Delete</button></td></tr>)}{!items.length&&<tr><td colSpan="6">No enquiries yet.</td></tr>}</tbody></table></div></section></AdminLayout>;
}
