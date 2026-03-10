import React from 'react'
import './swiper.css'
function swiper({change , numPage , swip , num }) {
    const pages=[];
  for (let i = 1 ;i <= numPage ;i++) {
    pages.push(i)
  } 
  
  return (
    <ul className="swipernum"   >
      <li
      >
        <a
        onClick={()=>
          swip(num -1)}>&larr;</a>
      </li>
            {
                pages.map((val)=>
                    <li
                    className={val === num ? ("active") : '' }
                key={val}
                onClick={()=>change(val)}
                    >
                        <a style={{color:'black'}}>{val}</a>
                    </li>
                )
            }
       <li
      >
        <a
        onClick={()=>
          swip(num +1)}>&rarr;</a>
      </li>
    </ul>
  )
}

export default swiper