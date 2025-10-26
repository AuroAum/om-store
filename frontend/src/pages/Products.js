import React, {useEffect, useState, useContext} from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function Products(){
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(()=>{
    fetch("http://localhost:5000/api/products")
      .then(res=>res.json())
      .then(data=>setProducts(data))
      .catch(err=>console.error(err));
  },[]);

  return (
    <div>
      <h2 style={{marginBottom:12}}>Our Coffees</h2>
      <div className="grid">
        {products.map(p=> <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
      </div>
    </div>
  );
}
