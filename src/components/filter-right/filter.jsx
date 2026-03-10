import React from 'react'
import { useState } from 'react';
import './filter.css'
const categories = [
    'All',
    "Men's Sneaker",
    "Men's Pants",
    "Men's Boot",
    'Bag',
    'Cap',
    'Earphones',
    'Bottle'
];

const filter = ({handleCategoryClick,filter}) => {
        return (
          <div className='filter' style={{ display: "flex", gap: "20px" }}>
            <div>
              <h2>All Categories</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    style={{
                      padding: "10px 20px",
                      backgroundColor: filter === category ? "#ffd700" : "#f0f0f0",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
  };        

export default filter