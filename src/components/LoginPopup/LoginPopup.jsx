import React, { useState } from "react";
import "./LoginPopup.css";

const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrState] = useState("Signup");

  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentState}</h2>
          <img onClick={() => setShowLogin(false)} alt="close" />
        </div>

        <div className="login-popup-inputs">
            {currentState==="Login"? <></>:<input type="text" placeholder="Your name" required />}
          
          <input type="email" placeholder="Your email" required />
          <input type="password" placeholder="Password" required />
        </div>

        <button type="submit">
          {currentState === "Signup" ? "Create Account" : "Login"}
        </button>
        <div className='login-popup-condition'>
            <input type='checkbox' required/>
            <p>By continuing, I agree to the terms of use & privacy policy.</p>

        </div>
        {currentState==='Login' ? 
        <p>Create a new account ? <span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>:
        <p>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></p>}
      </form>
    </div>
  );
};

export default LoginPopup;
