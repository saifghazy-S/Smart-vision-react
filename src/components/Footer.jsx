import React from 'react';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <a href="#hero" className="footer-logo">
            Smart <span className="cyan">Vision</span>
          </a>
          <p>
            Leading the next generation of computer vision and artificial
            intelligence solutions.
          </p>
          <div className="footer-socials">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Get In Touch</h4>
          <p><i className="fas fa-envelope"></i> el7adary@aivision.com</p>
          <p><i className="fas fa-map-marker-alt"></i> Alex, Egypt</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Smart Vision. Celestial Observer AI.</p>
      </div>
    </footer>
  );
};

export default Footer;
