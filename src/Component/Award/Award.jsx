import React from 'react';
import './Award.css';

const Stats = () => {
  return (
    <div className="stats-heading">
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-number">520%</div>
          <div className="stat-label">AWARDS WINNING</div>
        </div>
        
        <div className="stat-item">
          <div className="stat-number">99%</div>
          <div className="stat-label">SATISFIED CLIENTS</div>
        </div>
        
        <div className="stat-item">
          <div className="stat-number">3325</div>
          <div className="stat-label">CREATIVE PROJECTS</div>
        </div>
        
        <div className="stat-item">
          <div className="stat-number">54380</div>
          <div className="stat-label">LINES OF CODE</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;