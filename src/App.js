import "./App.css";

function App() {
  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">FitZone</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#trainers">Trainers</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="hero">
        <div className="hero-content">
          <h1>FitZone Gym</h1>
          <p>Transform Your Body. Transform Your Life.</p>
          <button>Join Now</button>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Us</h2>
        <p>
          FitZone Gym is a modern fitness center offering strength training,
          cardio programs, and professional coaching to help you reach your
          fitness goals.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="section services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">Personal Training</div>
          <div className="card">Weight Loss Programs</div>
          <div className="card">Strength Training</div>
          <div className="card">Group Classes</div>
        </div>
      </section>

      {/* TRAINERS */}
      <section id="trainers" className="section">
        <h2>Our Trainers</h2>
        <p>Certified professional trainers dedicated to your success.</p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2>Contact</h2>
        <p>📍 Bangalore</p>
        <p>📞 +91 98765 43210</p>
        <p>✉ fitzone@email.com</p>
      </section>

      <footer>© 2026 FitZone Gym</footer>
    </div>
  );
}

export default App;