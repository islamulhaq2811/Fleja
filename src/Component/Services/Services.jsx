import React from "react";
import "./Services.css"; 
import services1 from '/services1.jpg'
import services2 from '/services2.jpg'
import services3 from '/services3.jpg'
import services4 from '/services4.jpg'
import services5 from '/services5.jpg'
import services6 from '/services6.jpg'

const Services = () => {
  return (
    <div className="services">
      <h4 className="subtitle">MY SERVICES</h4>
      <h2 className="title">Interactive Services Offered Me</h2>

      
      <div className="card-container">
        <div className="card">
          <img src={services1} alt="Web Design" />
          <div className="overlay">
            <h3>Web Design</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        {/* <div className="card">
          <img src={services2} alt="Web Development" />
          <div className="overlay">
            <h3>Web Development</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={services3} alt="Photography" />
          <div className="overlay">
            <h3>Photography</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <br />

        <div className="card">
          <img src={services4} alt="Live Support" />
          <div className="overlay">
            <h3>Live Support</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={services5} alt="Content Writing" />
          <div className="overlay">
            <h3>Content Writing</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={services6} alt="Timely Deliverables" />
          <div className="overlay">
            <h3>Timely Deliverables</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div> */}
      </div>


    </div>
  );
};

export default Services;
