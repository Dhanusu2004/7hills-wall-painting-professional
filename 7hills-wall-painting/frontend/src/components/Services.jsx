import { useEffect, useState } from "react";
import { api } from "../api.js";
import { fallbackMachineImage, machineImageUrl } from "../machineImages.js";

export default function Services() {
  const [machines, setMachines] = useState([]);
  useEffect(() => { api.get("/api/machines").then(r => setMachines(r.data)).catch(() => {}); }, []);
  const featuredImage = machines[0] ? machineImageUrl(machines[0], 0) : "/wall-machine.png";
  return <>
    <section className="section machine" id="machine">
      <div className="machine-photo"><img src={featuredImage} alt={machines[0]?.name || "Wall painting machine"} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackMachineImage(0); }} /><div className="image-placeholder">7Hills wall painting machine</div></div>
      <div>
        <p className="eyebrow">OUR MACHINE</p>
        <h2>{machines[0]?.name || "7Hills Wall Painting Machine"}</h2>
        <p>{machines[0]?.description || "Explore a modern machine solution for residential, commercial and construction painting projects. Contact our team for specifications, pricing and availability."}</p>
        {machines[0]?.price && <p className="machine-price">Starting from {machines[0].price}</p>}
        <ul className="feature-list"><li>Designed to support efficient painting work</li><li>Product guidance and operating support</li><li>Ask us about specifications and service</li></ul>
        <a className="primary-btn" href="#contact">Enquire Now</a>
      </div>
    </section>
    <section className="section gallery-section" id="gallery">
      <div className="center"><p className="eyebrow">OUR WORK & MACHINES</p><h2>Image Gallery</h2><p>Take a closer look at 7Hills machine solutions.</p></div>
      <div className="gallery-grid">
        {machines.map((m, index) => <figure key={m._id}><img src={machineImageUrl(m, index)} alt={m.name} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackMachineImage(index); }} /><figcaption>{m.name}</figcaption></figure>)}
        {!machines.length && <div className="gallery-empty">Machine photos added by the admin will appear here.</div>}
      </div>
    </section>
    <section className="section services" id="services">
      <div className="center"><p className="eyebrow">WHAT WE OFFER</p><h2>Business support from 7Hills</h2></div>
      <div className="service-grid">
        <article className="service-card"><span>01</span><h3>Machine Sales</h3><p>Ask about machine models, pricing and availability.</p></article>
        <article className="service-card"><span>02</span><h3>Product Guidance</h3><p>Understand machine features and operation.</p></article>
        <article className="service-card"><span>03</span><h3>Technical Support</h3><p>Contact us for setup, maintenance and support.</p></article>
      </div>
    </section>
  </>;
}
