import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, weight = "1kg", quantity = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => 
        item.id === product.id && item.weight === weight
      );
      
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id && item.weight === weight
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prev, { 
        ...product, 
        weight, 
        quantity,
        totalPrice: product.price * quantity
      }];
    });
  };

  const removeFromCart = (productId, weight) => {
    setCartItems(prev => 
      prev.filter(item => !(item.id === productId && item.weight === weight))
    );
  };

  const updateQuantity = (productId, weight, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId && item.weight === weight
          ? { 
              ...item, 
              quantity: newQuantity,
              totalPrice: item.price * newQuantity 
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.totalPrice || item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};