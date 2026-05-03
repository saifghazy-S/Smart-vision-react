import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container-column contact-grid">
        <div className="contact-info">
          <div className="section-header">
            <h2 className="section-title">
              Initiate <span className="cyan">Contact</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Ready to deploy Smart Vision in your ecosystem? Reach out to our
            technical team for a demonstration.
          </p>
          <div className="contact-details">
            <div className="detail-item">
              <span className="detail-icon"><i className="fas fa-envelope"></i></span>
              <div>
                <span className="detail-label">Inquiries</span>
                <p>hello@smartvision.ai</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="detail-icon"><i className="fas fa-map-marker-alt"></i></span>
              <div>
                <span className="detail-label">Headquarters</span>
                <p>Silicon Valley, CA</p>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-card">
          <form onSubmit={(e) => e.preventDefault()}>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" />
            <label>Professional Email</label>
            <input type="email" placeholder="name@company.com" />
            <label>Project Scope</label>
            <textarea
              placeholder="Tell us about your visual intelligence needs..."
            ></textarea>
            <button type="submit" className="btn-cyan form-btn">
              Send Signal
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
