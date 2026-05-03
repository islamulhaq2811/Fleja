import React from 'react'
import aboutimg from '/aboutimg.jpg'
import "./About.css"
import { Aboutdata } from '../../data'

const Hero = () => {
  const {heading, about,img} = Aboutdata[0]
  return (
    <div className="container">
         <div className="Right_container">
       <h1>{heading}</h1> 
       <p>{about}</p> 

      </div>  
      <div className="Left_container">
          <img src={img} alt="" />
      </div>

     

    </div>
  )
}

export default Hero