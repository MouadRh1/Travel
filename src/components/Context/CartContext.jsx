// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Ajouter un élément au panier
  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, item]);
  };

  // Supprimer un élément du panier
  const removeFromCart = (id) => {
    // console.log("Panier actuel avant suppression : ", cartItems);
    // console.log("Suppression de l'élément avec ID :", id);
    setCartItems((prevItems) => {
      // prevItems.forEach((item) => {
      //   console.log("Comparaison :", item.ID, "==", id, "=>", item.ID === id);
      // });
      const updatedItems = prevItems.filter((item) => item.ID !== id);
      // console.log("Panier après suppression : ", updatedItems);
      return updatedItems;
    });
  };
  

  // Marquer comme payé un élément du panier
  const markAsPaid = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, status: "paid" } : item
      )
    );
  };

  const cartCount = cartItems.length;

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, markAsPaid, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
};
