import React, { createContext, useState, useEffect, useContext } from 'react'

const CartContext = createContext({
  cartList: [],
  addCartItem: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
  removeCartItem: () => {},
  clearCart: () => {},
  getItemQuantity: () => 0,
})

export const CartProvider = ({ children }) => {
  const [cartList, setCartList] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const storedCart = localStorage.getItem('cartData')
        return storedCart ? JSON.parse(storedCart) : []
      }
      return []
    } catch (e) {
      console.error('Error loading cart data from localStorage', e)
      return []
    }
  })

  // Sync to localStorage whenever cartList changes
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('cartData', JSON.stringify(cartList))
      }
    } catch (e) {
      console.error('Error saving cart data to localStorage', e)
    }
  }, [cartList])

  const addCartItem = (product) => {
    setCartList((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id)
      const formattedItem = {
        id: product.id,
        name: product.name,
        cost: product.cost,
        imageUrl: product.imageUrl || product.image_url,
        quantity: product.quantity || 1,
      }

      if (existingIndex !== -1) {
        return prevCart.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        )
      }
      return [...prevCart, formattedItem]
    })
  }

  const incrementCartItemQuantity = (id) => {
    setCartList((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decrementCartItemQuantity = (id) => {
    setCartList((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity - 1 }
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    )
  }

  const removeCartItem = (id) => {
    setCartList((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCartList([])
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('cartData')
      }
    } catch (e) {
      console.error('Error clearing cart data from localStorage', e)
    }
  }

  const getItemQuantity = (id) => {
    const found = cartList.find((item) => item.id === id)
    return found ? found.quantity : 0
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeCartItem,
        clearCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

export default CartContext
