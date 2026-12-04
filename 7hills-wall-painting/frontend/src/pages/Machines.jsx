import { useEffect, useState } from "react";
import { api } from "../api.js";
import AdminLayout from "../components/AdminLayout.jsx";
import { fallbackMachineImage, machineImageUrl } from "../machineImages.js";

const empty = { name:"", description:"", price:"" };
export default function Machines() {
  const [items,setItems]=useState([]); const [form,setForm]=useState(empty); const [file,setFile]=useState(null);
  const [editing,setEditing]=useState(null); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function load(){ try{const r=await api.get("/api/machines");setItems(r.data);}catch{setMessage("Could not load machines.");} }
  useEffect(()=>{load();},[]);
  function reset(){setForm(empty);setFile(null);setEditing(null);const input=document.getElementById("machine-image");if(input)input.value="";}
  async function submit(e){
    e.preventDefault();setBusy(true);setMessage("");
    const data=new FormData();Object.entries(form).forEach(([k,v])=>data.append(k,v));if(file)data.append("image",file);
    try{if(editing)await api.put(`/api/machines/${editing}`,data);else await api.post("/api/machines",data);setMessage(editing?"Machine updated.":"Machine added.");reset();load();}
    catch(err){setMessage(err.response?.data?.message||"Could not save machine.");}
    finally{setBusy(false);}
  }
  function edit(item){setEditing(item._id);setForm({name:item.name,description:item.description||"",price:item.price||""});setFile(null);window.scrollTo({top:0,behavior:"smooth"});}
  async function remove(id){if(!window.confirm("Delete this machine?"))return;try{await api.delete(`/api/machines/${id}`);setMessage("Machine deleted.");load();}catch{setMessage("Could not delete machine.");}}
  return <AdminLayout title="Machines">
    <section className="admin-panel form-panel"><div className="panel-heading"><h2>{editing?"Edit machine":"Add a machine"}</h2>{editing&&<button className="text-button" onClick={reset}>Cancel edit</button>}</div>
      <form className="machine-form" onSubmit={submit}>
        <label>Machine name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required placeholder="e.g. 7Hills Automatic Wall Painting Machine"/></label>
        <label>Price / Price label<input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="e.g. Contact for price"/></label>
        <label className="full-field">Description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the machine and its features"/></label>
        <label className="full-field">Machine image<input id="machine-image" type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files[0])}/><small>JPG, PNG or WebP. Maximum 5 MB.</small></label>
        <div className="full-field form-actions"><button className="primary-btn" disabled={busy}>{busy?"Saving...":editing?"Update machine":"Add machine"}</button></div>
      </form>{message&&<p className="inline-message">{message}</p>}
    </section>
    <section className="admin-panel"><div className="panel-heading"><h2>Machine catalogue ({items.length})</h2></div>
      <div className="machine-admin-grid">{items.map((item,index)=><article className="machine-admin-card" key={item._id}><div className="machine-admin-image"><img src={machineImageUrl(item,index)} alt={item.name} onError={event=>{event.currentTarget.onerror=null;event.currentTarget.src=fallbackMachineImage(index);}}/></div><div className="machine-admin-copy"><h3>{item.name}</h3><p>{item.description}</p><strong>{item.price}</strong><div className="card-actions"><button onClick={()=>edit(item)}>Edit</button><button className="danger-button" onClick={()=>remove(item._id)}>Delete</button></div></div></article>)}{!items.length&&<p>No machines added yet.</p>}</div>
    </section>
  </AdminLayout>;
}
