import React from 'react'
import './footer.css'
function footer() {
  return (
    <footer className="footer">
      <div className="footer-section about">
        <h2>About ShopCart</h2>
        <p>
          Eduaid theme number one world class university in the world. There are students always studying in this university for all time.
        </p>
        <ul className="contact-info">
          <li>📍 New York, USA</li>
          <li>📞 +880 123 456 789</li>
          <li>✉️ info@shopcart.com</li>
        </ul>
        <div className="social-media">
          <a href="#facebook">Facebook</a>
          <a href="#twitter">Twitter</a>
          <a href="#linkedin">LinkedIn</a>
          <a href="#instagram">Instagram</a>
          <a href="#pinterest">Pinterest</a>
        </div>
      </div>

      <div className="footer-section categories">
        <h2>Categories</h2>
        <ul>
          <li>All Products</li>
          <li>Shop</li>
          <li>Blog</li>
          <li>About</li>
          <li>Policy</li>
          <li>FAQs</li>
        </ul>
      </div>

      <div className="footer-section quick-links">
        <h2>Quick Links</h2>
        <ul>
          <li>Summer Sessions</li>
          <li>Events</li>
          <li>Gallery</li>
          <li>Forums</li>
          <li>Privacy Policy</li>
          <li>Terms of Use</li>
        </ul>
      </div>

      <div className="footer-section tweets">
        <h2>Recent Tweets</h2>
        <ul>
          <li>
            <strong>Aminur Islam</strong> @ShopCart Greetings! #HTML_Template <br />
            Grab your item, 50% Big Sale Offer !!
          </li>
          <li>
            <strong>Somrat Islam</strong> @ShopCart Hey! #HTML_Template <br />
            Grab your item, 50% Big Sale Offer !!
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default footer