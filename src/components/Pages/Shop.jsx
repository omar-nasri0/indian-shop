import React from 'react'
import Nav from './../Nav/nav'
import Hero from './../HeroA/hero'
import Section from '../Section-5/section'
function Shop() {
  return (
    <div>
      <Nav/>
      <Hero dec="Our Shop Page" from='Shop' to='Home'/>
      <Section/>
    </div>
  )
}

export default Shop