import React from 'react'
import Nav from '../Nav/nav'
import HeroHome from './../HeroHome/hero'
import Section from '../Section/section'
import Section_1 from './../Section-1/section'
import Section_2 from './../Section-2/section'
import Section_3 from './../Section-3/section'
import Section_4 from './../Section-4/section'
import Swiper from './../Swiper/swiper'
import Footer from './../Footer/footer'

function Home() {
  return (
    <div>
        <Nav/>
        <HeroHome/>
         <Section/>
        <Section_1/>
        <Section_2/>
        <Section_3/>
        <Section_4/>
        <Swiper/>
        <Footer/>  
    </div>
  )
}

export default Home