import React from 'react'
import { useState } from 'react';
import ProductCard from './../ProductSection-1/product'
import './section.css'
const productsData = [
  {
  imgUrl: './../../../public/8.jpg',
  category: 'Shoes',
  title: 'Nike Premier X',
  author: 'assets/images/course/author/01.jpg',
  brand: 'Nike',
  price: '$199.00',
  id: 1,
  },
  {
  imgUrl: './../../../public/9.jpg',
  category: 'Bags',
  title: 'Asthetic Bags',
  author: 'assets/images/course/author/02.jpg',
  brand: 'D&J Bags',
  price: '$199.00',
  id: 2,
  },
  {
  imgUrl: './../../../public/10.jpg',
  category: 'Phones',
  title: 'iPhone 12',
  author: 'src/assets/images/categoryTab/brand/apple.png',
  brand: 'Apple',
  price: '$199.00',
  id: 3,
  },
  {
  imgUrl: './../../../public/11.jpg',
  category: 'Bags',
  title: 'Hiking Bag 15 Nh100',
  author: 'assets/images/course/author/04.jpg',
  brand: 'Gucci',
  price: '$199.00',
  id: 4,
  },
  {
  imgUrl: './../../../public/12.jpg',
  category: 'Shoes',
  title: 'Outdoor Sports Shoes',
  author: 'assets/images/course/author/05.jpg',
  brand: 'Nike',
  price: '$199.00',
  id: 5,
  },
  {
  imgUrl: './../../../public/13.jpg',
  category: 'Beauty',
  title: 'COSRX Snail Mucin',
  author: 'assets/images/course/author/06.jpg',
  brand: 'Zaara',
  price: '$199.00',
  id: 6,
  },
  {
  imgUrl: './../../../public/14.jpg',
  category: 'Bags',
  title: 'Look Less Chanel Bag ',
  author: 'assets/images/course/author/01.jpg',
  brand: 'Gucci',
  price: '$199.00',
  id: 7,
  },
  {
  imgUrl: './../../../public/15.jpg',
  category: 'Shoes',
  title: 'Casual Sneakers',
  author: 'assets/images/course/author/02.jpg',
  brand: 'Bata',
  price: '$199.00',
  id: 8,
  },
  ]
function filter() {
    const categories = ['All', 'Shoes', 'Bags', 'Phones', 'Beauty'];
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = selectedCategory === 'All'
      ? productsData
      : productsData.filter(product => product.category === selectedCategory);
  
  return (
    <div className="section-1">
        <nav className="product-filter">
        <ul>
          {categories.map(category => (
            <li key={category} onClick={() => setSelectedCategory(category)} className={selectedCategory === category ? 'active' : ''}>
              {category}
            </li>
          ))}
        </ul>
      </nav>

       <div className="product-list">
        {filteredProducts.length > 0 ? (
     
            <ProductCard  product={filteredProducts} />
          
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  )
}

export default filter