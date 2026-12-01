export default function WhatsAppButton() {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER || "91XXXXXXXXXX";
  const message = encodeURIComponent("Hello 7Hills, I am interested in your wall painting machine.");
  return <a className="whatsapp-float" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer" aria-label="Chat with 7Hills on WhatsApp">WhatsApp</a>;
}
