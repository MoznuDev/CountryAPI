import React from 'react'
import Image from '../Image'
import Image7 from '../../assets/Image7.png'
import Product6 from "../../assets/Product6.png"
import Product5 from '../../assets/Product5.png'
import Product8 from '../../assets/Product8.png'
import Card from '../Card'

const BestSaler = () => {
  return (
    <>
      <div className="py-20 bg-white">
        <div className="max-w-screen-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center lg:text-left mb-10">
            Our BestSellers
          </h2>

          {/* Grid system */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-10">
            {/* Product One */}
            <div className="relative w-full hover:scale-105 duration-500">
             <div className="items-center m-auto">
                 <Image className={"w-full text-center"} imgSrc={Image7} />
             </div>
              <div className="absolute top-5 left-4">
                <Card className="text-white" text="New" />
              </div>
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

            {/* Product Two */}
            <div className="relative w-full hover:scale-105 duration-500">
              <Image imgSrc={Product6} />
              <div className="absolute top-5 left-4">
                <Card className="text-white" text="New" />
              </div>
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

            {/* Product Three */}
            <div className="relative w-full hover:scale-105 duration-500">
              <Image imgSrc={Product5} />
              <div className="absolute top-5 left-4">
                <Card className="text-white" text="New" />
              </div>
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

            {/* Product Four */}
            <div className="relative w-full hover:scale-105 duration-500">
              <Image imgSrc={Product8} />
              <div className="absolute top-5 left-4">
                <Card className="text-white" text="New" />
              </div>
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

export default BestSaler
