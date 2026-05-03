import React from 'react';

const About = () => {
  return (
    <section className="mission-vision" id="about">
      <div className="container-column">
        <div className="section-header">
          <h2 className="section-title">Our Mission & Vision</h2>
          <span className="section-line"></span>
        </div>
        <div className="mission-cards">
          <div className="glass-card">
            <div className="icon"><i className="fas fa-rocket"></i></div>
            <h3>Our Mission</h3>
            <p>
              توفير حلول ذكاء اصطناعي مبتكرة تساهم في تطوير الصناعة وتسهيل
              حياة البشر من خلال تقنيات الرؤية الحاسوبية.
            </p>
          </div>
          <div className="glass-card">
            <div className="icon"><i className="fas fa-eye"></i></div>
            <h3>Our Vision</h3>
            <p>
              أن نكون الفريق الرائد في تحويل الأفكار المعقدة إلى واقع ملموس
              باستخدام تقنيات الـ AI الأكثر تطوراً.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
