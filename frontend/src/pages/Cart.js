import React, {useContext} from "react";
import { CartContext } from "../context/CartContext";

export default function Cart(){
  const { cart, removeFromCart, total } = useContext(CartContext);

  return (
    <div>
      <h2 style={{marginBottom:12}}>Your Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <div>
          {cart.map((item, idx)=>(
            <div key={idx} className="cart-item">
              <div>
                <div>{item.name}</div>
                <div style={{color:'var(--muted)',fontSize:13}}>₹{item.price}</div>
              </div>
              <div>
                <button onClick={()=>removeFromCart(item.id)} style={{background:'transparent',border:'none',color:'#e05'}}>Remove</button>
              </div>
            </div>
          ))}
          <div style={{marginTop:12,fontWeight:600}}>Total: ₹{total}</div>
          <div style={{marginTop:12}}>
            <button className="btn" onClick={()=>{
              alert('Checkout not implemented in demo. To place orders: implement frontend form to POST /api/orders');
            }}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
