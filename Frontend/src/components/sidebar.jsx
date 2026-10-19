import React from 'react'
import './sidebar.css'

<link rel='stylsheet' href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"></link>


function sidebar() {
  return (
    <>

     <label>
        <div className='slide'>
            
            <ul className='slidebar-content'>
                <li><a href="" >Profile</a></li>
                <li><a href="" >Dashboard</a></li>
                <li><a href="" >Message</a></li>
                <li><a href="" >Filemanager</a></li>
                <li><a href="" >Portfolio</a></li>
               
            </ul>
            <ul className='slidebar-bottom-content'>
                 <li><a href="" >Settings</a></li>
                  <li><a href="" >logout</a></li>
            </ul>
       



    </div>


            
        </label>

    
    
    
    
    
    
    </>




  )
}

export default sidebar