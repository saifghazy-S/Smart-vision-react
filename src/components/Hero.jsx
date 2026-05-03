import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container hero-flex">
        <div className="hero-content">
          <span className="hero-badge">INTELLIGENCE REIMAGINED</span>
          <h1 className="hero-title">Smart <span className="cyan">Vision</span></h1>
          <p className="hero-text">
            Pioneering the future of intelligence. We bridge the gap between
            human perception and computational power.
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn-cyan">Explore Our Vision</a>
            <a href="#team" className="btn-outline">Learn More</a>
          </div>
        </div>
        <div className="hero-card">
          <img src="/eye.png" alt="Technology Eye" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
