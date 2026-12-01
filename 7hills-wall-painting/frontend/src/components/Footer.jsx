export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer-logo" href="#home">7HILLS</a>
      <p>Smart wall painting machine solutions.</p>
      <div className="footer-links">
        <a href="#home">Home</a><a href="#about">About</a>
        <a href="#machine">Machine</a><a href="#services">Services</a><a href="#contact">Contact</a>
      </div>
      <small>© {new Date().getFullYear()} 7Hills. All rights reserved.</small>
    </footer>
  );
}
