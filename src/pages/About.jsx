
function About() {
  return (
    <div className="page inner-page">

      <section className="page-hero">
        <span className="eyebrow">A LITTLE ABOUT US</span>

        <h1>
          More than just
          <span className="gradient-text"> pixels.</span>
          <br />
          A vision.
        </h1>

        <p>
          We believe technology should inspire, design should
          communicate, and every great idea deserves to be
          brought to life.
        </p>
      </section>

      <section className="story-section">
        <div className="story-visual">
          <div className="story-orb">A.</div>
          <span className="story-caption">CREATIVITY MEETS TECHNOLOGY</span>
        </div>

        <div className="story-content">
          <span className="eyebrow">OUR STORY / 001</span>
          <h2>Built on curiosity. Driven by <span>creativity.</span></h2>

          <p>
            AETHER was imagined as a space where bold ideas
            meet thoughtful execution. We explore new
            possibilities and challenge conventional thinking.
          </p>

          <p>
            Our philosophy is simple: create with intention,
            build with precision and never stop exploring.
          </p>

          <a href="/contact" className="text-link">
            Work with us ↗
          </a>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <span className="eyebrow">WHAT DEFINES US</span>
          <h2>Our core <span>values.</span></h2>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <span>01</span>
            <h3>Innovation</h3>
            <p>We embrace fresh perspectives and explore new possibilities.</p>
          </div>

          <div className="value-card">
            <span>02</span>
            <h3>Excellence</h3>
            <p>Every detail matters. We aim for quality in everything we create.</p>
          </div>

          <div className="value-card">
            <span>03</span>
            <h3>Integrity</h3>
            <p>We believe in honest communication and meaningful collaboration.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
