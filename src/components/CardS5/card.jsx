import React from 'react'
import { useState , useEffect } from 'react';
import StarsRating from './../Rating/rating'
import { Link } from 'react-router-dom';
import './card.css'
import SinglePage from '../SinglePageShop/singlepage'
function card ({ style ,newData}) {

  return (
    <div className={`${style ? 'flex' : 'list'}`}>
      {newData.map((val, i) => 
        <div className="cart" key={val.id} id={val.id}>
        <div className="image-container">
        <img src={val.img} alt={val.name} />
        <div className="icons">
    <div className="icon">👁️</div>
    <div className="icon">❤️</div>
    <div className="icon">🛒</div>
</div>
        </div>
        <div className="info">
        <p className='name'>{val.name}</p>
        <StarsRating storageKey={`product-rating-${val.id}`}/> 
        <p className='price'>${val.price}</p>
        </div>
      </div>
)}
      
    </div>
  )
}

  

export default card