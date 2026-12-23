import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/navbar.jsx'
import Login from './customers/login.jsx'
import Signup from './customers/signup.jsx'
import Devdashboard from './developers/Devdashboard'
import Home from './home.jsx'
import Landing from './customers/landing.jsx'
import Devsignup from './developers/Devsignup.jsx'
import Devprojectdetails from './developers/Devprojectdetails.jsx'
import Devprojectupload from './developers/Devprojectupload.jsx'
import About from './customers/about.jsx'
import BrowseProjects from './customers/BrowseProjects.jsx'
import HowItWorks from './customers/HowItWorks.jsx'
import TalkToZenvyro from './customers/TalkToZenvyro.jsx'
import CustomerDashboard from './customers/CustomerDashboard.jsx'


function AppRoutes() {
  const location = useLocation()
  const hideNavbar = ['/Login', '/Signup', '/Devsignup'].includes(location.pathname)

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Login' element={< Login/>}/>
          <Route path='/Signup' element={< Signup/>}/>
          <Route path='/Landing' element={< Landing/>}/>
          <Route path='/About' element={< About/>}/>
          <Route path='/BrowseProjects' element={< BrowseProjects/>}/>
          <Route path='/HowItWorks' element={< HowItWorks/>}/>
          <Route path='/TalkToZenvyro' element={< TalkToZenvyro/>}/>
          <Route path='/Dashboard' element={< CustomerDashboard/>}/>
          <Route path='/Devdashboard' element={< Devdashboard/>}/>
          <Route path='/Devsignup' element={< Devsignup/>}/>
          <Route path='/Devprojectdetails' element={< Devprojectdetails/>}/>
          <Route path='/Devprojectdetails/:projectId' element={< Devprojectdetails/>}/>
          <Route path='/Devprojectupload' element={< Devprojectupload/>}/>




      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
