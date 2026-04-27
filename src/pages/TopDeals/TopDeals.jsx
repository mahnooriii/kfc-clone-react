import React from 'react'
import '../TopDeals/TopDeals.css'

import crispy from '../../assets/images/crispy.png';
import love from '../../assets/images/new.png';
import family from '../../assets/images/familyfest3.png';


export default function TopDeals() {
  return (
    <div>
      {/* !-------------------------- creating top deals ----------------------> */}
<section class="top-deals">
  <h2>TOP DEALS <span class="underline"></span></h2>
  <div class="deals-container">

    {/* <!--------------- Deal Card 1 ----------------> */}
    <div class="deal-card">
      <div class="deal-image">
        <img src={crispy} alt="Crispy Duo Box"/>
        <div class="heart-icon">♥</div>
      </div>
      <div class="deal-content">
        <h3>Crispy Duo Box</h3>
        <div class="p">
        <p>          
          Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large fries + 2 Regular drinks</p>
       </div>
        <p class="price">Rs 1350</p>
        <button class="add-button">+ ADD TO BUCKET</button>
      </div>
    </div>

    {/* <!--------------- Deal Card 2 -------------------> */}
    <div class="deal-card">
      <div class="deal-image">
        <img src={crispy} alt="Crispy Duo Box"/>
        <div class="heart-icon">♥</div>
      </div>
      <div class="deal-content">
        <h3>Xtreme Duo Box</h3>
        <div class="p">
        <p>The irresistible combo of 2 Signature Zingers + 2 pcs Hot & Crispy Chicken + 1</p>
      </div>
        <p class="price">Rs 1560</p>
        <button class="add-button">+ ADD TO BUCKET</button>
      </div>
    </div>

    {/* <!-------------- Deal Card 3 ------------------> */}
    <div class="deal-card">
      <div class="deal-image">
        <img src={love} alt="Crispy Duo Box"/>
        <div class="heart-icon">♥</div>
      </div>
      <div class="deal-content">
        <h3>Value Bucket</h3>
        <div class="p">
        <p>Our pride and joy: hand-breaded and fried to perfection in house. 9 pcs of Colonel’s</p>
      </div>
        <p class="price">Rs 2490</p>
        <button class="add-button">+ ADD TO BUCKET</button>
      </div>
    </div>

     {/* <!----------- Deal Card 4 ----------------> */}
     <div class="deal-card">
      <div class="deal-image">
        <img src={family} alt="Crispy Duo Box"  class="img"/>
        <div class="heart-icon">♥</div>
      </div>
      <div class="deal-content">
        <h3>Family Festival 3</h3>
        <div class="p">
        <p>An ultimate meal for the fam. It includes 4 Zinger burgers + 4 pieces Hot and Crispy</p>
      </div>
        <p class="price">Rs 2490</p>
        <button class="add-button">+ ADD TO BUCKET</button>
      </div>
    </div> 

  </div>
</section>

    </div>
  )
}
