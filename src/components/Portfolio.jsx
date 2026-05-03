import React from 'react';

const cases = [
  { title: 'Computer Vision App', tag: 'MOBILE AI', desc: 'Real-time object recognition for logistics inventory management.', img: '/num1.jpg' },
  { title: 'Smart City Hub', tag: 'INFRASTRUCTURE', desc: 'Autonomous traffic flow optimization and public safety network.', img: '/num2.jpg' },
  { title: 'AI Health Assistant', tag: 'HEALTHCARE', desc: 'Deep-tissue scan analysis for early detection of complex pathologies.', img: '/num3.jpg' }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container-column">
        <div className="section-header">
          <h2 className="section-title">Case Studies</h2>
        </div>
        <p className="section-subtitle">
          Witness how Smart Vision transforms massive data streams into
          actionable operational intelligence.
        </p>
        <div className="case-grid">
          {cases.map((item, index) => (
            <div key={index} className="case-card">
              <div className="case-image">
                <img src={item.img} alt={item.title} />
              </div>
              <span className="case-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href="#" className="case-link">
                Explore Case <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
