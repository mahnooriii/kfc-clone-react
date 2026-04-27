import React from 'react'
import '../Footer/Footer.css'
import VectorLogo from '../../assets/KFC-Logo.png'
import utube from '../../assets/images/utube.png'
import insta from '../../assets/images/insta.png'
import facebook from '../../assets/images/facebook.png'


export default function Footer() {
  return (
    <div>
      
      {/* <!-- -----------------footer------------------- --> */}
    <footer class="kfc-footer">
      
            <div class="footer-center">
                <img src={VectorLogo} alt="kfc" class="footer-logo"/>
                <div class="social-icons">
                    <a href="#"><img src={utube} alt="youtube"/></a>
                    <a href="#"><img src={insta} alt="instagram"/></a>
                    <a href="#"><img src={facebook} alt="facebook"/></a>
                </div>
            </div>
            <div class="footer-links">
                <ul>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Mitao Bhoook</a></li>
                    <li><a href="#">Mitao Bhook - Scholarship</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">careers</a></li>
                </ul>
                <ul>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Store Locator</a></li>
                    <li><a href="#">Track Order</a></li>
                </ul>
                <ul>
                    <li><a href="#">Terms & Conditions</a></li>
                </ul>
                <div class="app-links">
                    <a href="#"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="app store"/></a>
                    <a href="#"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="google play"/></a>
                </div>
            </div>

            <div class="footer-bottom">
                <p>2025 KFC. All rights reserved</p>
                <div class="powered">
                  <span>Powered by</span>
                  <a href="#">mahnooriiX Technology Solutions</a>
                </div>
              </div>
    </footer>

    </div>
  )
}
