import React from 'react'
import bg from './../../assets/26.jpg'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import './hero.css'
function hero({dec , from ,to}) {

  return (

    <div className="heroShop" style={{backgroundImage:`url(${bg})` , backgroundPosition:'left'  }}>
        <h1>{dec}</h1>
        <p><Link to="/"> {from} </Link> / {to}</p>
    </div>
    
  )
}

export default hero