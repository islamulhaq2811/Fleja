import React from 'react'
import home from '/home.png'
import "./Hero.css"

const Hero = () => {
  return (
    <div className="container">
      <div className="Right_container">
          <img src={home} alt="home" />
      </div>

      <div className="Left_container">
       <h1>I'M A WEB DEVELOPER</h1> 
       <h2>AND FREELANSER</h2>
       <p>I am a passionate web developer with a strong focus on building modern, responsive, and user-friendly websites. I enjoy turning creative ideas into functional digital experiences through clean code and innovative design. My goal is to deliver impactful web solutions that combine creativity, functionality, and performance.</p> 
       <button>Contact Us</button>
      </div>

    </div>
  )
}

export default Hero