import React, { useState } from 'react';
import './Delivery.css'; 

export default function Delivery() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div>
      {/* Delivery Button */}
      <button onClick={() => setShowPopup(true)} className="delivery-btn">
        Select Delivery Location
      </button>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <div className="popup-header">
              <h3>Select Your Location for Delivery</h3>
              <button className="close-btn" onClick={() => setShowPopup(false)}>✖</button>
            </div>

            <div className="popup-body">
              <label>Enter Full Address</label>
              <div className="map-placeholder">
                <input type="text" placeholder="Enter your address" />
                <div className="fake-map">
                  📍 No Store Found (Map Image/Component goes here)
                </div>
              </div>

              <p className="note">📍 Kindly enable your location or use Search Location</p>

              <button className="btn confirm">Confirm Location</button>
              <button className="btn start">Start Your Order</button>

              <p className="login-link">Already a user? <span>Login</span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
