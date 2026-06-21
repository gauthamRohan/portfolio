import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-shell">
        <div className="contact-copy" data-reveal>
          <span className="section-kicker">Contact</span>
          <h2>Let&apos;s build something useful and memorable.</h2>
          <p className="section-desc">
            Reach out for data science, AI engineering, automation, or portfolio collaborations. The fastest way is still email.
          </p>

          <div className="contact-pills">
            <a href="mailto:rohanpkg07@gmail.com">rohanpkg07@gmail.com</a>
            <a href="https://github.com/rohanskt" target="_blank" rel="noreferrer">GitHub</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume PDF</a>
          </div>
        </div>

        <form
          className="contact-form-card"
          data-reveal
          style={{ '--delay': '120ms' }}
          onSubmit={(e) => {
            e.preventDefault();
            window.location = 'mailto:rohanpkg07@gmail.com?subject=Portfolio%20Contact&body=Hi%20Rohan';
          }}
        >
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Your email" required />
          <textarea name="message" placeholder="Tell me a little about what you want to build..." rows="6" required />
          <button className="btn btn-primary" type="submit">Start the conversation</button>
        </form>
      </div>
    </section>
  );
}
