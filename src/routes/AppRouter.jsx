import React from 'react'
import { Routes,Route } from 'react-router'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import About from '../pages/About'
import CartPage from '../pages/CartPage'
import Register from '../components/Register'

const AppRouter = () => {
  return (
    <div>
        <Routes>
            <Route path='/home' element={<Home />}/>
            <Route path='/products' element={<Shop />}/>
            <Route path='/about' element={<About />}/>
            <Route path='/cart' element={<CartPage />}/>
            <Route path='/register' element={<Register />}/>
        </Routes>
    </div>
  )
}

export default AppRouter