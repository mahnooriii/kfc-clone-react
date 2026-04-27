import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home/Home'
import Login from '../components/Login/Login'
import Terms from '../pages/SideBar/Terms/Terms'
import Privacy from '../pages/SideBar/Privacy/Privacy'
import ContactUs from '../pages/SideBar/ContactUs/ContactUs'
import AboutUs from '../pages/SideBar/AboutUs/AboutUs'
import Careers from '../pages/SideBar/careers/Careers'
import MitaoBhookScholarship from '../pages/SideBar/MitaoBhook-scholarship/MitaoBhook-scholarship'
import MitaoBhook from '../pages/SideBar/MitaoBhook/MitaoBhook'

const AppRoutes = () => {
  return (
    <div>
       
      <Routes>
        
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/Terms&Conditions' element={<Terms/>} />
        <Route path='/PrivacyPolicy' element={<Privacy/>} />
        <Route path='/ContactUs' element={<ContactUs/>} />
        <Route path='/AboutUs' element={<AboutUs/>} />
        <Route path='/Careers' element={<Careers/>} />
        <Route path='/MitaoBhook-scholarship' element={<MitaoBhookScholarship/>} />
        <Route path='/MitaoBhook' element={<MitaoBhook/>} />
        
      </Routes>
    </div>
  )
}

export default AppRoutes
