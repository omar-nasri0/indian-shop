
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Pages/Home'
import About from './components/Pages/About'
import Blogs from './components/Pages/Blog'
import Contact from './components/Pages/Contact'
import Shop from './components/Pages/Shop'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}/>
        <Route path="/About" element={<About />} />
        <Route path="/Blogs" element={<Blogs />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Shop" element={<Shop/>} />
      
    </Routes>
  </BrowserRouter>
  )
}

export default App
