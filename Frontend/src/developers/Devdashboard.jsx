import React from 'react'
import './Devdashboard.css'
import WebDevImage from './webdev.jpg'
import { NavLink } from 'react-router-dom'

function Devdashboard() {
  return (
    <>
      <div className='devdashboard-head-container'>
        <h1 className='devdashboard-head'>  All Projects </h1>
        <p className='devdashboard-head-content'>View all your projects and their current status</p>
      </div>
      <NavLink to = '/Devprojectdetails' className='devdashboard-project-upload-btn'>Upload new Projects</NavLink>
     

      <div className='devdashboard-boxes'>
        <div className='devdashboard-box1'>
          <img src={WebDevImage} alt='Webdevelopment-Image' className='Web-image'></img>
          <h3 className='devdashboard-box1-content'>Web Developement</h3>
          <p>make a projects ...what you want?</p>
          <button className='devdashboard-box1-btn'>view details</button>


        </div>
        <div className='devdashboard-box2'>
          <img src={WebDevImage} alt='Webdevelopment-Image' className='Web-image'></img>
          <h3 className='devdashboard-box2-content'>App Developement</h3>
          <p>make a projects ...what you want?</p>
          <button className='devdashboard-box2-btn'>view details</button>

        </div>
        <div className='devdashboard-box3'>
          <img src={WebDevImage} alt='Webdevelopment-Image' className='Web-image'></img>
          <h3 className='devdashboard-box3-content'>App Developement</h3>
          <p>make a projects ...what you want?</p>
          <button className='devdashboard-box3-btn'>view details</button>

        </div>
        <div className='devdashboard-box4'>
          <img src={WebDevImage} alt='Webdevelopment-Image' className='Web-image'></img>
          <h3 className='devdashboard-box4-content'>App Developement</h3>
          <p>make a projects ...what you want?</p>
          <button className='devdashboard-box4-btn'>view details</button>

        </div>

      </div>
      <div className='devdashboard-moving-bar'>
         <button className='moving-bar1-btn'>1</button>
          <button className='moving-bar2-btn'>2</button>
           <button className='moving-bar3-btn'>3</button>

      </div>

    </>
  )
}

export default Devdashboard