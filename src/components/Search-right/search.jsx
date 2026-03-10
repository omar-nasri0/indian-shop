import React, { useState } from 'react'
import './search.css'
const search =({product})=> {
    const [search , setSearch] = useState("")
    const filter = product.filter((pro)=> pro.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  return (
    <div className="search">
        <div className="form">
            <input type="text" placeholder='search' defaultValue={search} onChange={
                (e)=>setSearch(e.target.value)
                }/>
                
        </div>
        <div className="img-filter">
                    {
                    search && filter.map((product) => (
                        <div key={product.id} className="product-item">
                            <img src={product.img} alt={product.name} className="product-image" />
                            <div className="product-info">
                                <h2 className="product-name">{product.name}</h2>
                                <p className="product-price">${product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
        </div>
    
  )
}

export default search