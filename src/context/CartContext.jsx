import React, { createContext, useState } from "react";
import Swal from "sweetalert2"; // alert 

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // cartCount 
  const cartCount = cartItems.length;

  // Add to Cart Function
  const addToCart = (product) => {
    const exists = cartItems.some((item) => item.id === product.id);
    if (exists) {
      
      Swal.fire({
        icon: "warning",
        title: "Already Added!",
        text: `${product.name} is already in your cart.`,
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
     
      setCartItems([...cartItems, product]);
      Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${product.name} has been added to your cart.`,
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
