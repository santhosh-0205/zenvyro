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

     <div id='topbar-content-options'>
       <select className='topbar-content-option'>
        <option value="" ><li><a href="">Home</a></li></option>
      </select>
      <select className='topbar-content-option'>
         <option value="" ><li><a href="">Categories</a></li></option>
      </select>
      <select className='topbar-content-option'>
        <option value="" ><li><a href="">Features</a></li></option>
      </select>
       <select className='topbar-content-option'>
        <option value="" ><li><a href="">Pricing</a></li></option>
      </select>
       <select className='topbar-content-option'>
        <option value="" ><li><a href="">Contact</a></li></option>
      </select>
     </div>
    
    </ul>
     <input type="search" placeholder='Search....'  className='top-searchbar'/>
    

    <div>

      <NavLink to ="/login" className=' topbar-login-btn'>Login</NavLink>

        <NavLink to ="/signup" className=' topbar-signup-btn'>Signup</NavLink>
    </div>

   </header>
   
   
   </>
  )
}

export default landing