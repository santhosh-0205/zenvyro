import React from 'react'
import '../styles/login.css'
import BackgroundImage from '../styles/bg.jpg'
function login() {
  return (  
    <>
      <div className='background-property'>

        <img src={BackgroundImage} alt='background- property-loginpage' className='background-property-image'></img>

      <div className='loginpage-box'>

        <h1 className='login-page-head'>Login</h1>

        <div className='login-content'>

          <input type="email" placeholder='Enter your email or mobile no'  className='login-email' required />
          <input type="password" placeholder='Enter your Password' className='login-pass' />

           <p className='login-links'><a href="" className='login-forget-link'>forget password?</a><a href="/signup" className='login-signup-link'>signup</a></p>

          <div>
            <button className='login-submit-btn'>Submit</button>
          </div>
         
        </div>


      </div>
      </div>





    </>
  )
}

export default login