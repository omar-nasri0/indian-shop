import React from 'react'
import './section.css'
import { Link } from 'react-router-dom'
function section() {
    const products = [
        {
        imgUrl: './../../../public/2.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'DSLR Camera',
        },
        {
        imgUrl: './../../../public/3.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Shoes',
        },
        {
        imgUrl: './../../../public/4.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Photography',
        },
        {
        imgUrl: './../../../public/5.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Formal Dress',
        },
        {
        imgUrl: './../../../public/6.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Colorful Bags',
        },
        {
        imgUrl: './../../../public/7.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Home Decor',
        },
        ]
  return (
    <div className="section">
      <h2>Choose Any Products</h2>
      <h1>Buy Everything with Us</h1>
      <div className="cards-grid">
        {products.map((product , i) => (
          <div  className="card" key={i}>
            <div className="card-content">
              <h3>{product.title}</h3>
            </div>
            <img src={product.imgUrl} alt={product.imgAlt} className="card-image" />
            
          </div>
        ))}
        
      </div>
      <button className='btn'><Link to='/Shop'>get started now</Link></button>
    </div>
  )
}

export default section