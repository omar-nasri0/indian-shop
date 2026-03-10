import React from 'react'
import './section.css'
import person from './../../assets/17.png'
import CountUp from 'react-countup';
function section() {
    const data = [
        { value: '12600', label: 'Marchant Enrolled', iconColor: '#FF5722' },
        { value: '30', label: 'Certified Courses', iconColor: '#4CAF50' },
        { value: '100', label: 'Rewards and GiftCards', iconColor: '#FFEB3B' },
      ];
    
      return (
        <div className="section-3">
          <div className="left-section">
            {data.map((item, index) => (
              <div key={index} className="icon-box">
                <div
                  className="icon-circle"
                  style={{ backgroundColor: item.iconColor }}
                >
                  <div className="icon-flare"></div>
                </div>
                <div className="info">
                  <h3>+<CountUp end={item.value}/></h3>
                  <p>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
    
          <div className="center-section">
            <div className="image-container">
              <img
                src={person}
                alt="Marchant"
                className="profile-img"
              />
            </div>
          </div>
    
          <div className="right-section">
            <div className="text-section">
              <h2>Why Choose Us</h2>
              <h1>Become a Marchant</h1>
              <p>
                Take courses on your device with our app & learn all about business what
                you want. Just download & start to learn.
              </p>
              <button className="apply-btn">Apply Now</button>
            </div>
          </div>
        </div>
      );
}

export default section