import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

import { Autoplay, Pagination } from 'swiper/modules';

import './swiper.css'
function swiper() {
    const img=[
        {img:"./../../../public/20.png"},
        {img:"./../../../public/21.png"},
        {img:"./../../../public/22.png"},
        {img:"./../../../public/23.png"},
        {img:"./../../../public/24.png"},
        {img:"./../../../public/25.png"}
    ]
  return (
    <div className='swiper'>
      <Swiper
        slidesPerView={2}
        spaceBetween={20}
        
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
        

      >
        {
            img.map((val , i)=>(
                <SwiperSlide key={i} >
                 
                        <img src={val.img} alt="" />
                  
                </SwiperSlide>
            )
            )
        }
        
      </Swiper>
    </div>
  );
}
export default swiper