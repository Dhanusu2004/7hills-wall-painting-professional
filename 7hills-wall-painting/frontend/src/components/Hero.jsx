export default function Hero() {
  return <section className="hero" id="home">
    <div className="hero-content">
      <p className="eyebrow">WELCOME TO 7HILLS</p>
      <h1>Smarter painting.<br /><span>Better possibilities.</span></h1>
      <p>Discover wall painting machine solutions designed to support professional painting teams, contractors and modern construction projects.</p>
      <div className="hero-buttons">
        <a className="primary-btn" href="#contact">Request a Quote</a>
        <a className="secondary-btn" href="#machine">Explore Machine</a>
      </div>
      <div className="hero-trust"><span>✓ Product guidance</span><span>✓ Customer support</span></div>
    </div>
    <div className="hero-image">
      <img src="/wall-machine.png" alt="7Hills wall painting machine" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      <div className="image-placeholder">Add your machine photo<br /><strong>public/wall-machine.jpg</strong></div>
      <div className="image-tag">7HILLS · WALL PAINTING SOLUTIONS</div>
    </div>
  </section>;
}
