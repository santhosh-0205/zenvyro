import React from 'react'
import '../styles/signup.css'
import BGsignup from '../styles/bg.jpg'


function signup() {
  return (
    <>
    <div className='signup-page-BG'>
      <img src={BGsignup} alt="Background-imge"  className='signup-bg-image'></img>
      <div className='signuppage-box'>

        <h1 className='signup-page-head'>Signup</h1>

        <div className='signup-content'>
          <input type="text" placeholder='Enter your name' className='signup-name' />
          <input type="email" placeholder='Enter your email' className='signup-email' required />
          <input type="tel" name='mobile' placeholder='Enter your number' maxLength={10} required className='signup-number' />
          <input type="password" placeholder='Enter your Password' className='signup-pass' />

          <p className='signup-links'><a href="" className='signup-forget-link'>forget password?</a><a href="/login" className='signup-signup-link'>login</a></p>

          <div>
            <button className='signup-submit-btn'>Submit</button>
          </div>

        </div>
      </div>
      </div>
    </>
  )
}

export default signup