import React from 'react';
import './section.css';
import bg from './../../assets/16.jpg'

const WorkshopSection = () => {
  return (
    <section className="section-2" style={{backgroundImage:`url(${bg})` , backgroundPosition:"center"}}>
      <div className="workshop-content">
        <h4>SAVE THE DAY</h4>
        <h1>Join on Day Long Free Workshop for</h1>
        <h1><span>Advance Mastering On Sales</span></h1>
        <p>Limited Time Offer! Hurry Up</p>
      </div>
      
      <div className="workshop-form">
        <h3>Register Now</h3>
        <form>
          <input type="text" placeholder="Username" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone" required />
          <button type="submit">Register Now</button>
        </form>
      </div>
    </section>
  );
};

export default WorkshopSection;
