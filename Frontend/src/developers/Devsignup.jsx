import React from 'react'
import './devsignup.css'

function Devsignup() {
  return (
  <>
  <div className='devsignup-box'>
      <h2 className='devsignup-head'>Developer Signup</h2>
      <div className='dev-details'>
        Name <br /> <input type="text" placeholder='enter your name'  className='dev-name'/> <br />
        Mobile no <br /><input type="number" placeholder='enter your mobile number'  className='dev-mobile-no'/><br />

         Email <br /><input type="email" placeholder='enter your email'  className='dev-email'/><br />
         Spelized in <br /><input type="text" placeholder='java,react.css html,javascript,'  className='dev-skills'/><br />
          Pasword <br /><input type="password" placeholder='create your password' className='dev-pass'   /> <br />
         <button className='dev-singup-btn'>Sign up as a Developer</button>



      </div>


  </div>
    
  
  
  
  </>
  )
}

export default Devsignup