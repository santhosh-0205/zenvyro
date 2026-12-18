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

          <li><a href="Home">Home</a></li>
          <li><a href="FindTalent">Find Talent</a></li>
          <li><a href="HowItsWork">How its Work</a></li>
          <li><a href="About">About</a></li>

        </ul>
        <div>

          {/* <NavLink to ="/login" className=' topbar-login-btn'>Login</NavLink> */}

          <NavLink to="/signup" className=' topbar-signup-btn'>Signup</NavLink>
        </div>

      </header>


    </>
  )
}

export default landing