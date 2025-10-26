import React from "react";
export default function ProductCard({product, onAdd}){
  return (
    <div className="card">
      <img src={product.image_url} alt={product.name}/>
      <div className="pad">
        <h3 style={{margin:'0 0 6px'}}>{product.name}</h3>
        <p style={{margin:'0 0 10px', color:'var(--muted)'}}>{product.description}</p>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <strong>₹{product.price}</strong>
          <button className="btn" onClick={()=>onAdd(product)}>Add</button>
        </div>
      </div>
    </div>
  );
}
