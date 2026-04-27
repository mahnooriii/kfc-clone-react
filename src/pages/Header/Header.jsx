import React from 'react'
import '../Header/Header.css'
import banner from '../../assets/banner.jpg';



export default function Header() {
  return (
    <div>
          {/* <!-------------------------- KFC banner------------------------------ --> */}
          <section className="kfc-banner">
              
              <div className="image">
                <img src={banner} alt="KFC Bucket" className="main-image"/>
              </div>
      
            <div className="reorder-btn">
              <button>REORDER</button>
            </div>
          </section>
      
    </div>
  )
}
