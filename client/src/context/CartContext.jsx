import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  // Initialize cart items from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('bazario_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage', error);
      return [];
    }
  });

  // Initialize saved for later items from localStorage
  const [savedItems, setSavedItems] = useState(() => {
    try {
      const savedList = localStorage.getItem('bazario_saved');
      return savedList ? JSON.parse(savedList) : [];
    } catch (error) {
      console.error('Error loading saved items from localStorage', error);
      return [];
    }
  });

  // Persist cartItems to localStorage
  useEffect(() => {
    localStorage.setItem('bazario_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Persist savedItems to localStorage
  useEffect(() => {
    localStorage.setItem('bazario_saved', JSON.stringify(savedItems));
  }, [savedItems]);

  // Coupon states
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  // Add to cart
  const addToCart = (product, qty = 1) => {
    setCartItems((prevItems) => {
      const productId = product.id || product._id;
      // Find if item already exists in the cart with the same options
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          (item.id === productId || item._id === productId) &&
          item.selectedSize === product.selectedSize &&
          item.selectedColor === product.selectedColor
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += qty;
        return newItems;
      } else {
        return [
          ...prevItems,
          {
            ...product,
            id: productId, // ensure standard ID field exists
            quantity: qty,
            selectedSize: product.selectedSize || '',
            selectedColor: product.selectedColor || '',
          },
        ];
      }
    });
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId && item._id !== productId)
    );
  };

  // Update quantity
  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId || item._id === productId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Save for later
  const saveForLater = (productOrId) => {
    let productId;
    let itemToSave;

    if (typeof productOrId === 'object' && productOrId !== null) {
      productId = productOrId.id || productOrId._id;
      itemToSave = productOrId;
    } else {
      productId = productOrId;
      itemToSave = cartItems.find(
        (item) => item.id === productId || item._id === productId
      );
    }

    if (productId) {
      setSavedItems((prevSaved) => {
        const isAlreadySaved = prevSaved.some(
          (item) => item.id === productId || item._id === productId
        );
        if (isAlreadySaved) return prevSaved;
        if (itemToSave) {
          return [...prevSaved, itemToSave];
        }
        return prevSaved;
      });
      // Remove from cart if it exists there
      removeFromCart(productId);
    }
  };

  // Move back to cart
  const moveToCart = (productId) => {
    const itemToMove = savedItems.find(
      (item) => item.id === productId || item._id === productId
    );
    if (itemToMove) {
      // Add back to cart
      addToCart(itemToMove, itemToMove.quantity || 1);
      // Remove from savedItems
      setSavedItems((prevSaved) =>
        prevSaved.filter((item) => item.id !== productId && item._id !== productId)
      );
    }
  };

  // Remove from saved
  const removeFromSaved = (productId) => {
    setSavedItems((prevSaved) =>
      prevSaved.filter((item) => item.id !== productId && item._id !== productId)
    );
  };

  // Coupon Operations
  const applyCoupon = (code) => {
    const sanitized = code.trim().toUpperCase();
    if (sanitized === 'BAZARIO10') {
      setCouponCode(sanitized);
      setDiscountPercent(10);
      return { success: true, percent: 10 };
    } else if (sanitized === 'SAVE20') {
      setCouponCode(sanitized);
      setDiscountPercent(20);
      return { success: true, percent: 20 };
    } else {
      return { success: false, message: 'Invalid coupon code' };
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
  };

  // Computed properties
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + (parseFloat(item.price) || 0) * item.quantity,
    0
  );
  
  // Expose subtotal as cartTotal as well for backwards compatibility
  const cartTotal = subtotal;

  const discount = subtotal > 0 ? subtotal * (discountPercent / 100) : 0;
  const shipping = subtotal > 0 ? (subtotal > 50 ? 0 : 10) : 0;
  const tax = subtotal > 0 ? subtotal * 0.01 : 0;
  const total = subtotal > 0 ? subtotal - discount + shipping + tax : 0;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        savedItems,
        cartCount,
        cartTotal,
        subtotal,
        discount,
        shipping,
        tax,
        total,
        couponCode,
        discountPercent,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        saveForLater,
        moveToCart,
        removeFromSaved,
        applyCoupon,
        removeCoupon,
      }}
    >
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
