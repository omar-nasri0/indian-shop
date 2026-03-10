import React from 'react'
import './section.css'
import gp from './../../assets/18.jpg'
import as from './../../assets/19.jpg'
function section() {
    return (
        <div className="section-4">
          <button className="signup-btn">Sign up for Free</button>
          <h2>Shop Anytime, Anywhere</h2>
          <p>Take shop on your any device with our app & learn all time what you want. Just download & install & start to learn</p>
          <div className="download-buttons">
            <img src={gp} alt="" />
            <img src={as} alt="" />
          </div>
        </div>
      );
}

export default section