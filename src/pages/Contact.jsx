
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="page inner-page">

      <section className="contact-hero">
        <span className="eyebrow">LET'S START A CONVERSATION</span>

        <h1>
          Have an idea?
          <br />
          <span className="gradient-text">Let's talk.</span>
        </h1>

        <p>
          Every great project starts with a conversation.
          Tell us what you're imagining.
        </p>
      </section>

      <section className="contact-layout">

        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's create something <span>meaningful.</span></h2>

          <p>
            Whether you have a project in mind, a question
            or simply want to connect, we'd love to hear from you.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <small>EMAIL US</small>
              <strong>hello@aether.studio</strong>
            </div>
          </div>

          <div className="contact-detail">
            <span>⌖</span>
            <div>
              <small>OUR APPROACH</small>
              <strong>Ideas without boundaries.</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="eyebrow">SEND A MESSAGE</span>

          <label>Your name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email address</label>
          <input type="email" placeholder="you@example.com" required />

          <label>Subject</label>
          <input type="text" placeholder="What's on your mind?" required />

          <label>Your message</label>
          <textarea
            placeholder="Tell us about your idea..."
            rows="5"
            required
          ></textarea>

          <button type="submit" className="primary-btn">
            Send Message ↗
          </button>

          {submitted && (
            <p className="success-message">
              Thanks! Your message has been submitted in this demo.
            </p>
          )}
        </form>

      </section>
    </div>
  );
}

export default Contact;
