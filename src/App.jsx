import { useState } from 'react'
import Cart from './components/cart/Cart'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import { useCart } from './hooks/useCart'
import Home from './pages/Home'

const App = () => {
  const [showCart, setShowCart] = useState(false)
  const cart = useCart()

  const addToCart = (product) => {
    cart.add(product)
    setShowCart(true)
  }

  return (
    <>
      <Navbar setShowCart={setShowCart} />
      <Home addToCart={addToCart} />
      <Footer />
      <Cart cart={cart} showCart={showCart} setShowCart={setShowCart} />
    </>
  )
}

export default App
