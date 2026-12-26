import { useState } from 'react'

/** The cart: one line per product, with a quantity. It lasts until the page is reloaded. */
export const useCart = () => {
  const [items, setItems] = useState([])

  const add = (product) => {
    setItems((all) =>
      all.some((item) => item.image === product.image)
        ? all.map((item) => (item.image === product.image ? { ...item, quantity: item.quantity + 1 } : item))
        : [...all, { name: product.name, image: product.image, price: Number(product.price), quantity: 1 }]
    )
  }

  /** Taking away the last one removes the line. */
  const changeQuantity = (image, step) => {
    setItems((all) =>
      all
        .map((item) => (item.image === image ? { ...item, quantity: item.quantity + step } : item))
        .filter((item) => item.quantity > 0)
    )
  }

  const remove = (image) => setItems((all) => all.filter((item) => item.image !== image))

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return { items, count, subtotal, add, changeQuantity, remove }
}
