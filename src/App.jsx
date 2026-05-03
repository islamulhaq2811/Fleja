import React from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Service from './pages/Service.jsx'
import Skill from './pages/Skill.jsx'
import Work from './pages/Work.jsx'
import Contact from './pages/Contact.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar/Navbar.jsx'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes >
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/service' element={<Service />}/>
        <Route path='/skill' element={<Skill />}/>
        <Route path='/work' element={<Work />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
