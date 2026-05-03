import React from 'react';
import './Contacts.css';
import { ContactData } from '../../data';

const ContactBanner = () => {
  const {one, two, three, btn, img} = ContactData
  return (
    <div className="contact-banner">
      <div className="banner-content">
        <h2>{one}</h2>
        <h1>{two}</h1>
        <p>
          {three}
        </p>
        <button className="contact-btn">{btn}</button>
        {/* <img src={img} alt="" /> */}
      </div>
    </div>
  );
};

export default ContactBanner;
