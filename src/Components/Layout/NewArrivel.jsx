// src/components/Sections/NewArrivel.jsx
import React from 'react'
import Image from '../Image'
import Product1 from '../../assets/Product1.png'
import Product2 from '../../assets/Product2.png'
import Product3 from '../../assets/Product3.png'
import Product4 from '../../assets/Product4.png'
import Cart from '../Cart'

const products = [
  { id: 1, name: 'Chair Model 1', price: 120, image: Product1 },
  { id: 2, name: 'Sofa Modern', price: 250, image: Product2 },
  { id: 3, name: 'Wood Table', price: 180, image: Product3 },
  { id: 4, name: 'Dining Chair', price: 160, image: Product4 },
]

const NewArrivel = () => {
  return (
    <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <div key={product.id} className="relative group">
          {/* Product Image */}
          <Image imgSrc={product.image} />

          {/* Overlay Cart */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <Cart product={product} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default NewArrivel
