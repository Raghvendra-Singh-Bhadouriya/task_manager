import { useState } from 'react'
import './App.css'
import Form from './pages/Form'
import Dashboard from './pages/Dashboard'
import Navbar from './navigation/Navbar'
import AllRoutes from './navigation/AllRoutes'
import Footer from './navigation/Footer'

function App() {

  return (
    <>
      <Navbar />
      <AllRoutes />
      <Footer />
    </>
  )
}

export default App
