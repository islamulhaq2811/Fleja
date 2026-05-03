import React from "react";
import "./Branding.css";
import {BrandingData} from '../../data';

const Branding = () => {
  return (
    <div className="branding-container">
      <div className="branding-card">
        {BrandingData.map((data, index)=>{
          return(
            <div key={index}>
              <h3>{data.title}</h3>
              {<p>{data.para}</p>}
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Branding;
