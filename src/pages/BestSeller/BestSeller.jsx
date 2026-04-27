import React from 'react'
import '../BestSeller/BestSeller.css'
import krunch from '../../assets/images/krunch.png';
import hot from '../../assets/images/Hot_Crispy_Zinger_Crunch_Box.png';
import chikenChips from '../../assets/images/chikenChips.png';

export default function BestSeller() {
  return (
    <div>
       {/* <!---------------------- creating BEST SELLER section noww -------------------------> */}
      <section class="best-sellers">
        <h2 class="title">BEST SELLERS <span class="underline"></span></h2>
        <div class="cards-container">
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Krunch Burger</h3>
            <div class="price-tag">Rs<span>310</span></div>
            <img src={krunch} alt="Krunch Burger" />
          </div>
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Krunch Combo</h3>
            <div class="price-tag">Rs<span>590</span></div>
            <img src={hot} alt="Krunch Combo" />
          </div>
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Chicken & Chips</h3>
            <div class="price-tag">Rs<span>620</span></div>
            <img src={chikenChips} alt="Chicken & Chips" />
          </div>
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Hot Wings Bucket</h3>
            <div class="price-tag">Rs<span>670</span></div>
            <img src={hot} alt="Hot Wings Bucket" />
          </div>
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Hot Wings Bucket</h3>
            <div class="price-tag">Rs<span>670</span></div>
            <img src={hot} alt="Hot Wings Bucket" />
          </div>
          <div class="product-card">
            <div class="red-stripes"></div>
            <h3>Hot Wings Bucket</h3>
            <div class="price-tag">Rs<span>670</span></div>
            <img src={hot} alt="Hot Wings Bucket" />
          </div>
      
          
        </div>
      </section>
    </div>
  )
}
