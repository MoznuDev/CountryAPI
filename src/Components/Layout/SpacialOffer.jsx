import React from 'react'
import Image from '../Image'
import Image3 from '../../assets/Image3.png'
import Image4 from '../../assets/Image4.png'
import Image5 from '../../assets/Image5.png'
import Image6 from '../../assets/Image6.png'
import Card from '../Card'

const SpacialOffer = () => {
  return (
    <>
    <div className="py-20 bg-white">
  <div className="max-w-mContainer  mx-auto px-4">
    <h2 className="text-2xl font-bold lg:text-left text-center mb-6">
      Special Offers
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-10">
      {/* Spacial Product One */}
      <div className="relative w-full transform hover:scale-105 duration-500">
        <Image imgSrc={Image3} />
        <Card className="text-white absolute top-4 left-4" text="New" />
        <div className="flex justify-between items-center mt-3">
          <div className="font-medium">
            <h2 className="text-lg">Basic Crew Neck Tee</h2>
            <h2 className="text-gray-500">Black</h2>
          </div>
          <div>
            <h2 className="font-semibold">$44.00</h2>
          </div>
        </div>
      </div>

      {/* Spacial Product Two */}
      <div className="relative w-full transform hover:scale-105 duration-500">
        <Image imgSrc={Image4} />
        <Card className="text-white absolute top-4 left-4" text="New" />
        <div className="flex justify-between items-center mt-3">
          <div className="font-medium">
            <h2 className="text-lg">Basic Crew Neck Tee</h2>
            <h2 className="text-gray-500">Black</h2>
          </div>
          <div>
            <h2 className="font-semibold">$44.00</h2>
          </div>
        </div>
      </div>

      {/* Spacial Product Three */}
      <div className="relative w-full transform hover:scale-105 duration-500">
        <Image imgSrc={Image5} />
        <Card className="text-white absolute top-4 left-4" text="New" />
        <div className="flex justify-between items-center mt-3">
          <div className="font-medium">
            <h2 className="text-lg">Basic Crew Neck Tee</h2>
            <h2 className="text-gray-500">Black</h2>
          </div>
          <div>
            <h2 className="font-semibold">$44.00</h2>
          </div>
        </div>
      </div>

      {/* Spacial Product Four */}
      <div className="relative w-full transform hover:scale-105 duration-500">
        <Image imgSrc={Image6} />
        <Card className="text-white absolute top-4 left-4" text="New" />
        <div className="flex justify-between items-center mt-3">
          <div className="font-medium">
            <h2 className="text-lg">Basic Crew Neck Tee</h2>
            <h2 className="text-gray-500">Black</h2>
          </div>
          <div>
            <h2 className="font-semibold">$44.00</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    </>
  )
}

export default SpacialOffer