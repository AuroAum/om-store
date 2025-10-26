import React from "react";
export default function Home(){
  return (
    <section className="hero">
      <h1 style={{fontSize:36, marginBottom:10}}>Welcome to Om Store ☕</h1>
      <p style={{color:'var(--muted)', marginBottom:18}}>Freshly brewed happiness in every cup.</p>
      <a className="btn" href="/products">Shop Now</a>
    </section>
  );
}
