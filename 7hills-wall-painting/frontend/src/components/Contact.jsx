import { useState } from "react";
import { api } from "../api.js";

const initialForm = { name: "", phone: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Sending...");
    try {
      await api.post("/api/enquiries", form);
      setStatus("Thank you! Your enquiry has been submitted.");
      setForm(initialForm);
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not submit your enquiry. Please check the connection and try again.");
    }
  }

  return (
    <section className="section contact" id="contact">
      <div>
        <p className="eyebrow">CONTACT 7HILLS</p>
        <h2>Let's discuss your painting needs</h2>
        <p>Interested in our wall painting machine? Share your details and message. Our team can follow up with you.</p>
        <p className="contact-detail">Email: dhanusu13052004@gmail.com</p>
        <p className="contact-detail">Phone: +91 63693 18281</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input name="phone" type="tel" placeholder="Phone number" value={form.phone} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email address (optional)" value={form.email} onChange={handleChange} />
        <textarea name="message" placeholder="Tell us what you need" rows="5" value={form.message} onChange={handleChange} />
        <button className="primary-btn" type="submit">Send Enquiry</button>
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </section>
  );
}
