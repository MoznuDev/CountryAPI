import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import Ad1 from '../../assets/Ad1.png'
import Ad2 from '../../assets/Ad2.png'
import Ad3 from '../../assets/Ad3.png'
import { Link } from 'react-router-dom'

const Selse = () => {
  return (
    <>
      <div className="py-20">
        <div className='max-w-screen-2xl mx-auto'>
          <Flex className="flex flex-col md:flex-row gap-4">
            {/* Left Ad */}
            <div className="w-full md:w-1/2">
              <Link to="/">
                <Image imgSrc={Ad1} className="w-full rounded-lg" />
              </Link>
            </div>

            {/* Right Ads */}
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <Link to="/">
                <Image imgSrc={Ad2} className="w-full rounded-lg" />
              </Link>
              <Link to="/">
                <Image imgSrc={Ad3} className="w-full rounded-lg" />
              </Link>
            </div>
          </Flex>
        </div>
      </div>
    </>
  )
}

export default Selse
