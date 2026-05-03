import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'HTML', percentage: 90 },
    { name: 'CSS', percentage: 80 },
    { name: 'JavaScript', percentage: 70 },
    { name: 'React', percentage: 70 },
    { name: 'Node.js', percentage: 65 }
  ];

  return (
    <div className="skills-container">

      <div className="skills-header">
        <h2>Some Of My Skills</h2>
      </div>

    
      <div className="skills-content">
        <div className="skills-progress">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-info">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.percentage}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Description */}
        <div className="skills-description">
          <h3>Every Day Is a New Challenge</h3>
          <p>
            I believe in continuous learning and improving my skills.
            Every project I work on is an opportunity to explore new
            technologies and grow as a developer.
          </p>
          <p>
            From front-end design to back-end logic, I focus on writing
            clean, efficient, and maintainable code. My goal is to deliver
            quality solutions that make a real impact.
          </p>
          <div className="button">
            <button>Hire Me</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
