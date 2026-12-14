
function Home() {
  return (
    <div className="page">

      <section className="hero">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot"></span>
            INDEPENDENT DIGITAL STUDIO
          </span>

          <h1>
            We create
            <span className="gradient-text"> digital</span>
            <br />
            experiences
            <br />
            that <span className="outline-text">matter.</span>
          </h1>

          <p className="hero-description">
            We combine creativity, technology and imagination
            to build digital experiences that leave a lasting
            impression.
          </p>

          <div className="hero-actions">
            <a href="/about" className="primary-btn">
              Discover Our Story <span>↗</span>
            </a>

            <a href="/contact" className="secondary-btn">
              Start a Project
            </a>
          </div>

          <div className="hero-bottom">
            <span>DESIGN WITH PURPOSE.</span>
            <span>BUILT FOR THE FUTURE. ↓</span>
          </div>
        </div>

        <div className="hero-orbit">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit-core">
            <span>✳</span>
          </div>

          <div className="floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Creative thinking</strong>
              <small>Ideas without limits</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <h2>01<span>+</span></h2>
          <p>Creative vision</p>
        </div>
        <div>
          <h2>∞</h2>
          <p>Possibilities</p>
        </div>
        <div>
          <h2>100<span>%</span></h2>
          <p>Passion for design</p>
        </div>
        <div>
          <h2>24/7</h2>
          <p>Inspired thinking</p>
        </div>
      </section>

      <section className="services-section">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Turning ideas into <span>impact.</span></h2>
          <p>Three pillars. One creative vision.</p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <span className="service-number">01 / DESIGN</span>
            <div className="service-icon">✳</div>
            <h3>Digital Design</h3>
            <p>
              Beautiful interfaces, thoughtful experiences
              and visuals that communicate.
            </p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-card">
            <span className="service-number">02 / DEVELOPMENT</span>
            <div className="service-icon">⌘</div>
            <h3>Development</h3>
            <p>
              Modern digital solutions built with
              performance, precision and purpose.
            </p>
            <span className="service-arrow">↗</span>
          </div>

          <div className="service-card">
            <span className="service-number">03 / STRATEGY</span>
            <div className="service-icon">◈</div>
            <h3>Creative Strategy</h3>
            <p>
              Transforming ambitious ideas into
              meaningful digital experiences.
            </p>
            <span className="service-arrow">↗</span>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
        <h2>Let's make something <span>extraordinary.</span></h2>
        <a href="/contact" className="primary-btn">
          Get in touch ↗
        </a>
      </section>

    </div>
  );
}

export default Home;
