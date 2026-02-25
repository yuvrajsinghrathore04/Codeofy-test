import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Testimonials from './pages/Testimonials'
<<<<<<< HEAD
=======
import Checkout from './pages/Checkout'
>>>>>>> 0d6fbae9034e3acbe33f8c731a94e50d96d04ade

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/services' element={<Services/>}></Route>
      <Route path='/testimonials' element={<Testimonials/>}></Route>
      <Route path='/portfolio' element={<Portfolio/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
<<<<<<< HEAD
=======
      <Route path='/checkout' element={<Checkout/>}></Route>
>>>>>>> 0d6fbae9034e3acbe33f8c731a94e50d96d04ade
    </Routes>
    </BrowserRouter>
  )
}

export default App
