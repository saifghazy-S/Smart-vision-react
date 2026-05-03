import React from 'react';

const Core = () => {
  return (
    <section className="core-section">
      <div className="container-column">
        <div className="section-header">
          <h2 className="section-title">The Core of Smart Vision</h2>
        </div>
        <p className="section-subtitle">
          Leveraging next-generation neural architectures to solve the world's
          most complex visual challenges.
        </p>
        <div className="core-grid">
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-brain"></i></div>
            <h3>Neural AI</h3>
            <p>
              Advanced deep learning models designed for real-time edge
              processing and high-fidelity pattern recognition.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-camera"></i></div>
            <h3>Computer Vision</h3>
            <p>
              State-of-the-art optical recognition pipelines that enable
              machines to interpret and act on visual data with 99.9%
              accuracy.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><i className="fas fa-cogs"></i></div>
            <h3>Smart Solutions</h3>
            <p>
              Tailored ecosystems that integrate vision AI into existing
              hardware for seamless digital transformation of industries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Core;
