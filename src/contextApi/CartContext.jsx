import { createContext, useEffect, useState } from "react";

const CART_STORAGE_KEY = "skymart-cart";

const isCartItem = (item) =>
  item !== null &&
  typeof item === "object" &&
  typeof item.id === "number" &&
  typeof item.title === "string" &&
  typeof item.price === "number" &&
  typeof item.quantity === "number" &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0;

const loadCartItems = () => {
  if (typeof window === "undefined") return [];

  try {
    const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
    if (storedItems === null) return [];

    const parsedItems = JSON.parse(storedItems);
    if (Array.isArray(parsedItems) && parsedItems.every(isCartItem)) {
      return parsedItems;
    }

    throw new Error("Saved cart data has an invalid format.");
  } catch (error) {
    console.error("Unable to restore the saved cart.", error);
    return [];
  }
};

export const CartStore = createContext();

export const CartContext = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadCartItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save the cart.", error);
    }
  }, [cartItems]);

  return (
    <CartStore.Provider value={{ cartItems, setCartItems }}>
      {children}
    </CartStore.Provider>
  );
};