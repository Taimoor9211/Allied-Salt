import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  // Load orders from localStorage on component mount
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('alliedSaltOrders')) || [];
    setOrders(savedOrders);
  }, []);

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem('alliedSaltOrders', JSON.stringify(orders));
  }, [orders]);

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

  // Order management functions
  const createOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      id: `ALLIED-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
      status: 'ordered',
      tracking: [
        { 
          status: 'ordered', 
          date: new Date().toLocaleString('en-PK'), 
          description: 'Order placed successfully' 
        }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              tracking: [
                ...order.tracking,
                {
                  status: newStatus,
                  date: new Date().toLocaleString('en-PK'),
                  description: getStatusDescription(newStatus)
                }
              ]
            }
          : order
      )
    );
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case 'confirmed': return 'Order confirmed by seller';
      case 'packed': return 'Order packed and ready for dispatch';
      case 'shipped': return 'Order shipped via courier';
      case 'delivered': return 'Order delivered successfully';
      default: return 'Status updated';
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.totalPrice, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      orders,
      createOrder,
      updateOrderStatus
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