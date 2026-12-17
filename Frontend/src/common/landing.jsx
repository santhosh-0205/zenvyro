import React from 'react'
import '../styles/landing.css'
import BackgroungImange from '../styles/bg.jpg'
import { NavLink } from 'react-router-dom'

function landing() {
    return (
        <>
            <div className='landing-box'>
                <img src={BackgroungImange} alt="full-body-image" className='full-body-bg-image' ></img>

                <div className='landing-head-content'>
                    <h1 className='landing-page-head-content-0'>Find the right talent.</h1>
                    <h1 className='landing-page-head-content-1'>Bring your ideas to life.</h1>
                </div>
                <p className='landing-page-para'>Hire trusted freelancers for your project and <br></br> get high-quality word, on time and within budget..</p>


                    <NavLink to ="/Devsignup" className='landing-page-join-as-developer-btn'>Join as Developer</NavLink>
                <NavLink to ='/Login'  className='lading-page-getstart-btn'>Get Started</NavLink>
   
             


            </div>




        </>
    )
}

export default landing