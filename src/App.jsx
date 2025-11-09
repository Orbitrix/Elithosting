import { useState } from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Home, Hosting, Domain, Contact, Auth, About } from './pages/index'
import { Navbar, Footer } from './components/index'

function App() {
  const location = useLocation()
  const hideHeaderFooter = ['/auth'].includes(location.pathname)

  return (
    <div>
      {!hideHeaderFooter && <Navbar />}
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/hosting' element={<Hosting />} />
        <Route path='/domain' element={<Domain />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/auth' element={<Auth />} />
      </Routes>

      {!hideHeaderFooter && <Footer />}

      
    </div>
  )
}

export default App
