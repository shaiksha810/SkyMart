import { createContext, useState } from "react";

export const CartStore = createContext()



export const CartContext = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    const [cartDetails, setCartDetails] = useState({})
  
    return(
        <CartStore.Provider value={{ cartItems, setCartItems, cartDetails, setCartDetails }}>
            {children}
        </CartStore.Provider>
    )
}