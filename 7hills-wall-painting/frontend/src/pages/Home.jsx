import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Services from "../components/Services.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

export default function Home() {
  return <><Navbar /><main><Hero /><About /><Services /><Contact /></main><Footer /><WhatsAppButton /></>;
}
