import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({children})=>{
  const [cart, setCart] = useState([]);
  const addToCart = (item) => setCart(prev=>[...prev, item]);
  const removeFromCart = (id) => setCart(prev=>prev.filter(i=>i.id !== id));
  const total = cart.reduce((s, i) => s + Number(i.price || 0), 0);
  return <CartContext.Provider value={{cart, addToCart, removeFromCart, total}}>{children}</CartContext.Provider>
}
