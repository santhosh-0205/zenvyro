import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx'
import Login from './common/login.jsx'
import Signup from './common/signup.jsx'
import Devdashboard from './developers/Devdashboard'
import Home from './home.jsx'
import Landing from './common/landing.jsx'
import Devsignup from './developers/Devsignup.jsx'
import Devprojectdetails from './developers/Devprojectdetails.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
     <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Navbar' element={<Navbar />}/>
          <Route path='/Login' element={< Login/>}/>
          <Route path='/Signup' element={< Signup/>}/>
          <Route path='/Landing' element={< Landing/>}/>
          <Route path='/Devdashboard' element={< Devdashboard/>}/>
          <Route path='/Devsignup' element={< Devsignup/>}/>
          <Route path='/Devprojectdetails' element={< Devprojectdetails/>}/>




     </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
