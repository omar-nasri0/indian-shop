import React, { useState } from 'react'
import './section.css'
import products from './../../products.json'
import Card from './../CardS5/card'
import SwiperNum from './../SwiperNum/swiper'
import Search from './../Search-right/search'
import Filter from './../filter-right/filter'

function section() {
    const [style, setStyle] = useState ('flex');
    const [num , setNum] = useState(1)
    const numProduct = 12;
    const lastItem = numProduct * num; 
    const firstItem = lastItem -  numProduct;
    const [items , setItems] = useState(products)
    const newData = items.slice(firstItem, lastItem)
    const change=(i)=>{
        setNum(i)
    }
    const numPage = Math.ceil(products.length / numProduct)
    const swip = (goToPage) =>{
      if (goToPage >=1 && goToPage <= numPage) {
        setNum(goToPage)
      }
    }
     const [filter , setFilter] = useState("All")
      
        const handleCategoryClick = (category) => {
          setFilter(category);
          let filteredItems;
          if (category === "All") {
            filteredItem = products
          } else {
           filteredItems = products.filter(item => item.category === category);
            
          }
          setItems(filteredItems); 
          setNum(1)
        };
    return (
      <div className="section-5">
        <div className="father-section-5">
          <div className="left">
            <div className="left-top">
              <p className='pleft'>Showing {lastItem} of 84 Results</p>
              <p className='pleft' onClick={() => setStyle(!style)}>Toggle theme</p>
            </div>
            <div className="left-b">
              <Card items={items} style={style}  newData={newData} />
            </div>
          </div>
          <div className="right">
            <Search product={products} />
             <Filter filter={filter} handleCategoryClick={handleCategoryClick}/> 
          </div>
        </div>
        
        <SwiperNum num={num} swip={swip} length={products.length} numPage={numPage} product={products} change={change}/>
      </div>
    );
  }
  

export default section