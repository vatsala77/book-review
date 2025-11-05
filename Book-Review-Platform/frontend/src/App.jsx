import React, { useState } from 'react'
import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Review from './pages/Review/Review'
import Login from './components/login/Login'
import Add from './pages/Add/Add'

function App() {

  const [showLogin , setShowLogin] = useState(false)
  return (
    <>
    {showLogin? <Login setShowLogin={setShowLogin}/> : <></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin}/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/book/:id' element={<Review/>}/>
      <Route path='/add-book' element={<Add/>}/>
     </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App