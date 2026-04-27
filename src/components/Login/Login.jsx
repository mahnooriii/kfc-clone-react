import React from 'react';
import '../Login/Login.css';

function Login() {
  return (
    <div className="container">
      <div className="card">
        <div className="back-button">
          <span>&#x276E;</span>
        </div>

        <img
          src="https://www.kfcpakistan.com/static/media/login-animation.857cb4f842a7a27eed63.gif"
          alt="Budha_baba"
        />

        <div className="form-container">
          <h1>Welcome!</h1>

          <label htmlFor="phone">Phone Number (3XXXXXXXXX)</label>
          <div className="input-group">
            <span className="prefix">+92</span>
            <input
              type="tel"
              id="phone"
              maxLength="10"
              placeholder="3001234567"
            />
          </div>

          
          <button className="logi-btn">LOGIN</button>

          <button className="google-btn">
            <span className="google-icon">G</span>
            LOGIN WITH GOOGLE
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
