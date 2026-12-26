import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Cart from './Components/Cart'
import Home from './Pages/Home'

const App = () => {

  const [showCart, setShowCart] = useState(false)
  return (
    <>
      <Navbar setShowCart={setShowCart} />
      <Home />
      <Footer />
      <Cart showCart={showCart} setShowCart={setShowCart} />
    </>
  )
}

export default App