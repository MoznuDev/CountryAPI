import React from 'react'
import Image from '../Image'
import Ads from '../../assets/Ads.png'
import Container from '../Container'

const Time = () => {
  return (
   <>
   <div className='max-w-screen-2xl mx-auto'>
   <div data-aos="fade-right" >
        <Image className={"w-full"} imgSrc={Ads}/>
    </div>
   </div>
   
   </>
  )
}

export default Time