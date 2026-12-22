import React from 'react'
import './Devprojectdetails.css'
import { FaFile } from "react-icons/fa6";

function Devprojectdetails() {
  return (
    <>

    <div className='project-container'>
      <h1 className=' devproject-head'>Project Upload Details</h1>
    </div>
    <div className='projectdetails'>


        <div className=' project-name-container'>
          <p > <FaFile />Project name </p>
          <input type="text"  placeholder=" Enter project name" className='Project-name'/>
        </div>
    </div>
    
    
    </>
  
  )
}

export default Devprojectdetails