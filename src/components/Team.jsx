import React from 'react';

const teamMembers = [
  { name: 'Alex Chen', role: 'Lead AI Scientist', img: '/num1.jpg' },
  { name: 'Sarah Jenkins', role: 'Senior Developer', img: '/num2.jpg' },
  { name: 'Marcus Thorne', role: 'UI/UX Designer', img: '/num3.jpg' },
  { name: 'Elena Rodriguez', role: 'Systems Architect', img: '/num1.jpg' }
];

const Team = () => {
  return (
    <section id="team" className="team-section">
      <div className="container-column">
        <div className="section-header team-header">
          <h2 className="section-title">The Architects</h2>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="team-card animate__animated animate__fadeInUp" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="member-img">
                <img src={member.img} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
