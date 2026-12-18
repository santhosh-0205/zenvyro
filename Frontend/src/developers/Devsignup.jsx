import React from 'react'
import './devsignup.css'
import BackgroundImage from '../styles/bg.jpg'

function Devsignup() {
  return (
    <>

      <img src={BackgroundImage} alt=" BG-Image" className='Dev-signup-BG' ></img>
      <div className='devsignup-box'>
        <h2 className='devsignup-head'>Developer Signup</h2>
        <div className='dev-details'>
          
          <p className='Dev-name'>Name</p>

          <input type="text" placeholder='enter your name' className='dev-name' />

          <p className='Dev-mobile-no'>Mobile no</p>

          <input type="number" placeholder='enter your mobile number' className='dev-mobile-no' /><br />

          <p className='Dev-email'>Email</p>

          <input type="email" placeholder='enter your email' className='dev-email' />

          <p className=' Dev-skills'>Spelized in*</p>

          <input type="text" placeholder='java,react.css html,javascript,' className='dev-skills' />

          <p className='Dev-pass'>Pasword</p>

          <input type="password" placeholder='create your password' className='dev-pass' />

          <button className='dev-singup-btn'>Sign up as a Developer</button>



        </div>


      </div>




    </>
  )
}

export default Devsignup