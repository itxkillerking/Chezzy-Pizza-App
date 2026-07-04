import { createContext, useContext, useState } from 'react';

// Create the cart context
const CartContext = createContext();

// Custom hook to use cart anywhere in the app
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}

// Cart provider — wraps the entire app
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add pizza to cart (or increase quantity if already there)
  function addToCart(pizza) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.pizza.id === pizza.id);

      if (existingItem) {
        // Pizza already in cart — increase quantity
        return prevItems.map((item) =>
          item.pizza.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // New pizza — add to cart
      return [...prevItems, { pizza, quantity: 1 }];
    });
  }

  // Remove pizza from cart completely
  function removeFromCart(pizzaId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.pizza.id !== pizzaId)
    );
  }

  // Update quantity for a specific pizza
  function updateQuantity(pizzaId, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(pizzaId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.pizza.id === pizzaId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // Clear the entire cart
  function clearCart() {
    setCartItems([]);
  }

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.pizza.unitPrice * item.quantity,
    0
  );

  // Calculate total number of items
  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
