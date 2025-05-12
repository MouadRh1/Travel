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
    setCartItems((prevItems) => {
      // Version robuste qui gère à la fois 'id' et 'ID'
      const updatedItems = prevItems.filter((item) => 
        (item.id !== id) && (item.ID !== id)
      );
      
      // Debug optionnel
      if (updatedItems.length === prevItems.length) {
        console.warn("Aucun élément supprimé - ID non trouvé", {
          idRecherché: id,
          typeId: typeof id,
          élémentsDansPanier: prevItems.map(i => i.id || i.ID)
        });
      }
      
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
