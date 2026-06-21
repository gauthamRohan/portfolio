import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>Copyright {new Date().getFullYear()} Rohan Sakthivel P. Built with React.</p>
        <div className="links">
          <a href="mailto:rohanpkg07@gmail.com">Email</a>
          <a href="https://github.com/rohanskt" target="_blank" rel="noreferrer">GitHub</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  );
}
