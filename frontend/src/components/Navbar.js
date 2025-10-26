import React from "react";
export default function Navbar(){
  return (
    <nav className="nav">
      <div>
        <a href="/" className="brand">Om Store</a>
      </div>
      <div>
        <a href="/">Home</a>
        <a href="/products">Shop</a>
        <a href="/cart">Cart</a>
        <a href="/about">About</a>
      </div>
    </nav>
  );
}
