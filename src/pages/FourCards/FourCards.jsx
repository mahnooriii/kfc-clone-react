import React from 'react'
// import '../pages/FourCards.css'
import '../FourCards/FourCards.css'
import favBanner from '../../assets/images/favorites-banner.png'
import pickupBanner from '../../assets/images/pickup-banner.png'
import appLink from '../../assets/images/download_our App.jpg'
import ss from '../../assets/images/Screenshot 2025-04-11 000512.png'


export default function FourCards() {
  return (
    <div>

        
{/* <!-------------------- creating 4 cardss above footer----------------- --> */}

  <section class="promo-grid">
  
    <div class="card card1">
      <img src={favBanner} alt="Pick-Up From Store" />
      
    </div>
    <div class="card card2">
      <img src={pickupBanner} alt="Favorite Orders" />
    </div>
    <div class="card card3">
      <img src={appLink} alt="Download App" />
    </div>
    <div class="card card4">
      <img src={ss} alt="Explore Menu" class="explore"/>
      <p>Adding 11 herbs and spices, Explore our menu and add items to your cart.</p>
      {/* <!-- <button class="btn-expo">EXPLORE MENU</button> --> */}
    </div>
    
    
  </section>

      
    </div>
  )
}
