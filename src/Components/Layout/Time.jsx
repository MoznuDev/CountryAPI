import React from 'react'
import Image from '../Image'
import Ads from '../../assets/Ads.png'
import Container from '../Container'

const Time = () => {
  return (
   <>
   <Container>
   <div data-aos="fade-right" >
        <Image className={"w-full"} imgSrc={Ads}/>
    </div>
   </Container>
   
   </>
  )
}

export default Time