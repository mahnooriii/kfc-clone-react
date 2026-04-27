import React from 'react'
import '../ExploreMenu/ExploreMenu.css'
import everyDay from '../../assets/images/everyday-value.png';
import alCart from '../../assets/images/Ala-Carte-&-Combos.png';
import signature from '../../assets/images/Signature-Boxe.png';
import sharing from '../../assets/images/Sharing explore.png';

export default function ExploreMenu() {
  return (
    <div>
      
          {/* <!------------- creating explore-menu section --------------> */}
          <section className="explore-menu">
            <h2>EXPLORE MENU <span class="underline"></span></h2>
            <div className="menu-carousel">
                <div class="menu-card">
                    <img src={everyDay} alt="everyday value" class="expo"/>
                    <p>Everyday Value</p>
                    <div class="underline"></div>
                </div>
                <div class="menu-card">
                    <img src={alCart} alt="ala carte" class="expo"/>
                    <p>Ala-Carte-&-Combos</p>
                    <div class="underline"></div>
                </div>
                <div class="menu-card">
                    <img src={everyDay} alt="promotion" class="expo"/>
                    <p>Promotion</p>
                    <div class="underline"></div>
      
                </div>
                <div class="menu-card">
                    <img src={signature} alt="Signature-Boxe" class="expo"/>
                    <p>Signature-Boxe</p> 
                    <div class="underline"></div>
      
                </div>
                <div class="menu-card">
                    <img src={sharing} alt="Sharing" class="expo"/>
                    <p>Sharing</p>
                    <div class="underline"></div>
      
                </div>
                <div class="menu-card">
                    <img src={signature} alt="snacks" class="expo"/>
                    <p>Snacks-&-Beverages</p>
                    <div class="underline"></div>
                </div>
            </div>
        </section>
    </div>
  )
}
