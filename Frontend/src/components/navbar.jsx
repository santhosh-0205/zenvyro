import React from 'react'
import './navbar.css'
import Zenvyro from './zenvyrologo.png'
import { NavLink } from 'react-router-dom'

function landing() {
  return (
   <>


   <header className='topbar'>
    <img src={Zenvyro} alt="Project-Logo" className='project-logo-icon' />
    <h2 className='topbar-head'>ENVYRO</h2>
    <ul className='topbar-content-head'>
      <li><a href="">Home</a></li>
      <li><a href="">Find Talent</a></li>
      <li><a href="">How its Work</a></li>
      <li><a href="">About</a></li>

</ul>
    <div>

      <NavLink to ="/login" className=' topbar-login-btn'>Login</NavLink>

        <NavLink to ="/signup" className=' topbar-signup-btn'>Signup</NavLink>
    </div>

   </header>
   
   
   </>
  )
}

export default landing