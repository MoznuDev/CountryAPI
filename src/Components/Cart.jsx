// src/components/Cart.jsx
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaCartArrowDown, FaHeart, FaUndo } from 'react-icons/fa';


const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="relative  ">
      <img src={product.image} alt={product.name} className="rounded-lg" />
      <div className="absolute bottom-6 right-2 bg-primary text-white px-3 py-1 rounded-md mx-auto">
        <div className="flex justify-center items-center gap-2">
          <h2>Add to Wish List</h2>
          <FaHeart/>
        </div>
        <div className="flex justify-center items-center gap-2 text-right">
          <h2>Compare</h2>
          <FaUndo/>
        </div>
        
<button
        onClick={() => addToCart(product)}
        className=""
      >
       <div className="flex justify-center items-center gap-2 text-right">
        <h2> Add to Cart</h2>
       <div className="p-2 rounded-full bg-white/15">
         <FaCartArrowDown/>
       </div>
       </div>
      </button>
      </div>
     
    </div>
  );
};

export default ProductCard;

