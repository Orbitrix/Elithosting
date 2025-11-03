import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { Home, Hosting, Domain, Contact, Auth, About } from './pages/index'
import { Navbar, Footer } from './components/index'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/hosting' element={<Hosting />} />
        <Route path='/domain' element={<Domain />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/auth' element={<Auth />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
