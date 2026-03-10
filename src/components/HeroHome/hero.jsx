import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './hero.css'
import data from './../../products.json'
import bg from './../../assets/1.jpg'
import Category from './../Category/category'
function hero() {
    const[search ,setSearch]=useState("")
    const[filter , setFilter]=useState(data)
    const handleSearch = e =>{
        const one = e.target.value
        setSearch(one);
        const tow = data.filter((r) => r.name.toLocaleLowerCase().includes(one.toLocaleLowerCase()))
        setFilter(tow)
    }
  return (
    <div className="hero-container" style={{backgroundImage:`url(${bg})` , backgroundPosition:"right" }}>
      <h1>Search Your One From <span>Thousand</span> Of Products</h1>
      <div className="search-box">

          <Category />
        <input
          type="text"
          className="search-input"
          placeholder="Search your product"
          value={search}
          onChange={handleSearch}
        />
        <button className="search-button">
           
        </button>
      </div>
      <p style={{marginTop:"25px"}}>We Have The Largest Collection of products</p>
      <ul className='suggestions-box'>{
        search && filter.map((y , i) => 
            <li className='suggestion-item'  key={i}>
              <Link  to={`/Shop/${y.id}`}>{y.name}</Link>
              </li>
        )
        }</ul>
    </div>
  )
}

export default hero