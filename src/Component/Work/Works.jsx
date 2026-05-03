import React from 'react'
import work1 from '/work1.jpg'
import work2 from '/work2.jpg'
import work3 from '/work3.jpg'
import work4 from '/work4.jpg'
import work5 from '/work5.jpg'
import work6 from '/work6.jpg'
import './Works.css';

const Works = () => {
  return (
    <div className="container-fluid">
        <div className="heading">
            <h2>MY WORKS</h2>
            <h4>SOME OF MY COMPLETE PROJECTS</h4>
        </div>
        <div className="img-container">
        <div className="container-Right">
            <img src={work1} alt="work1" />
        </div>
        <div className="container-left">
            <img src={work2} alt="work2" />
            <img src={work3} alt="work3" />
            
        </div>
        </div>

         {/* <div className="img-container2">
        <div className="container-Right2">
            <img src={work4} alt="work4" />
            <img src={work5} alt="work5" />
          
        </div>
        <div className="container-left2">
            <img src={work6} alt="work6" />
            
        </div>
        </div> */}

    </div>

  )
}

export default Works