import React, { useState } from 'react';
import '../Navbar/Sidebar.css'
import { Link } from 'react-router';
function Sidebar() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* ----------------NavBar---------------------- */}
      <nav className="navbar">
        <div className="left-section">

          {/* --------- menu sidebar ------------ */}
         
          <button id="openSidebar" onClick={toggleSidebar}>
            <div className="menu-icon">
              <img
                src="https://cdn-icons-png.flaticon.com/512/7710/7710488.png"
                alt="menu"
                className="menu"
              />
            </div>
          </button>

         
          {isSidebarOpen && <div id="overlay" onClick={toggleSidebar}></div>}

          {/* Sidebar */}
          <div id="sidebar" className={isSidebarOpen ? 'open' : ''}>
            <button className="login-button">LOGIN</button>

            
            <div className="toggle-wrapper">
              <div className="toggle">
                <span className="day active">Day</span>
                <span className="night">Night</span>
              </div>
            </div>

            <hr />

           
            <ul className="icon-links">
              <li>
                <a href="storeLocator">
                  <i className="fa-solid fa-location" style={{ color: '#cf3a3a' }}></i> 🏪Store Locator
                </a>
              </li>
              <li>
                <a href="trackOrder">
                  <i className="fa-solid fa-pizza-slice" style={{ color: '#cf3a3a' }}></i> 🚴🏻‍♀️Track Order
                </a>
              </li>
              <li>
                <a href="exploreMenu">
                  <i className="fa-solid fa-person-digging" style={{ color: '#d33636' }}></i> 🔍Explore Menu
                </a>
              </li>
            </ul>

            <hr />

            
            <ul className="nav-links">
              <li><Link to="/AboutUs">About Us</Link></li>
              <Link ><li>FeedBack</li></Link>
              <li><Link to="/Terms&Conditions">Terms & Conditions</Link></li>
              <li><Link to="/PrivacyPolicy">Privacy Policy</Link></li>
              <li><Link to="/ContactUs">Contact Us</Link></li>
              <li><Link to="/MitaoBhook">Mitao Bhook</Link></li>
              <li><Link to="/MitaoBhook-scholarship">Mitao Bhook - Scholarship</Link></li>
              <li><Link to="/Careers">Careers</Link></li>
            </ul>

          </div>

          <Link to="/">
            <img src="https://www.pngplay.com/wp-content/uploads/9/KFC-Logo-PNG-Free-File-Download.png" alt="kfc logo" className="kfc-logo" />
          </Link>


          <div className="nav-buttons">
            <button className="nav-btn">
              <img
                src="https://www.kfcpakistan.com/static/media/Delivery.793adbaa710baf75ba78.png"
                alt="Delivery"
                className="icon"
              />
              DELIVERY
            </button>
            <button className="nav-btn">
              <img
                src="https://www.kfcpakistan.com/static/media/pickup.47bb874f83ea6acb5a47.png"
                alt="pickup"
                className="icon"
              />
              PICKUP
            </button>
          </div>
        </div>

        <div className="right-section">
          <div className="cart">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg"
              alt="cart"
              className="cart-icon"
            />
            <span className="cart-count">0</span>
          </div>
          <Link to="/login"><button className="login-btn">LOGIN</button></Link>
        </div>
      </nav>


    </>
  );
}

export default Sidebar;
