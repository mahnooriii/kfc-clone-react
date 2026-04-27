import { useEffect, useState } from 'react'
import './App.css'
import Footer from './components/Footer/Footer';
import { Route,Router, Routes } from 'react-router';
import AppRoutes from './routes/AppRoutes';
import Sidebar from './components/Navbar/Sidebar';



function App() {

  return (
    <>
      <Sidebar/>
      <AppRoutes/>
      <Footer />
    
    </>

  )
}

export default App