import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import { 
  fetchCartItems, 
  removeFromCart, 
  payReservation, 
  payAllCart 
} from '../../Api/CartService';

function CartModal({ isModalOpen, toggleModal }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const cartCount = cartItems.length;

  // Charger les éléments du panier
  useEffect(() => {
    if (isModalOpen) {
      const loadCart = async () => {
        setIsLoading(true);
        try {
          const items = await fetchCartItems();
          setCartItems(items);
        } catch (err) {
          setError("Erreur lors du chargement du panier");
        } finally {
          setIsLoading(false);
        }
      };
      
      loadCart();
    }
  }, [isModalOpen]);

  // Supprimer un élément
  const handleRemove = async (reservationId) => {
    setIsLoading(true);
    try {
      const success = await removeFromCart(reservationId);
      if (success) {
        setCartItems(cartItems.filter(item => item.id !== reservationId));
        setSuccessMessage("Article supprimé du panier");
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err) {
      setError("Erreur lors de la suppression");
    } finally {
      setIsLoading(false);
    }
  };

  // Payer un seul élément
  const handlePaySingle = async (item) => {
    setIsLoading(true);
    try {
      const result = await payReservation(item.id);
      if (result.status === "success") {
        setCartItems(cartItems.filter(cartItem => cartItem.id !== item.id));
        setSuccessMessage(`Paiement réussi pour ${item.title}`);
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        setError(result.message || "Erreur de paiement");
      }
    } catch (err) {
      setError("Erreur lors du paiement");
    } finally {
      setIsLoading(false);
    }
  };

  // Payer tout le panier
  const handlePayAll = async () => {
    if (cartItems.length === 0) return;
    
    setIsLoading(true);
    try {
      const reservationIds = cartItems.map(item => item.id);
      const result = await payAllCart(reservationIds);
      
      if (result.status === "success") {
        setCartItems([]);
        setSuccessMessage("Tous les paiements ont été effectués avec succès");
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        setError("Certains paiements ont échoué");
      }
    } catch (err) {
      setError("Erreur lors du traitement des paiements");
    } finally {
      setIsLoading(false);
    }
  };

  // Calcul du prix total
  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
      return sum + (price || 0);
    }, 0).toFixed(2);
  };

  return (
    <>
      {/* Icône du panier avec badge */}
      <div className="relative cursor-pointer" onClick={toggleModal}>
        <FiShoppingCart className="text-xl md:text-2xl text-gray-800" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
            {cartCount}
          </span>
        )}
      </div>

      {/* Modale */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-amber-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                Votre Panier
              </h2>
              <button
                onClick={toggleModal}
                className="p-1 rounded-full hover:bg-gray-100 transition"
                disabled={isLoading}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Notifications */}
            {(error || successMessage) && (
              <div className={`px-4 py-2 mx-4 mt-2 rounded-md ${
                error ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
              }`}>
                {error || successMessage}
              </div>
            )}

            {/* Contenu */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {isLoading && cartItems.length === 0 ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
                </div>
              ) : cartCount === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 text-gray-300 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-700 mb-1">
                    Votre panier est vide
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Ajoutez des activités pour commencer
                  </p>
                  <button
                    onClick={toggleModal}
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition"
                  >
                    Parcourir les activités
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm"
                    >
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Image */}
                        <div className="w-full md:w-1/3 h-40 overflow-hidden rounded-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform"
                          />
                        </div>

                        {/* Détails */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-bold text-gray-800">
                              {item.title}
                            </h3>
                            <span className="text-lg font-semibold text-amber-600">
                              {item.price}
                            </span>
                          </div>

                          {/* Détails de réservation */}
                          {item.bookingDetails && (
                            <div className="mt-3 space-y-2 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                                <span>
                                  {new Date(
                                    item.bookingDetails.date
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                <span>{item.bookingDetails.time}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                  />
                                </svg>
                                <span>
                                  {item.bookingDetails.adults} adulte
                                  {item.bookingDetails.adults > 1 ? "s" : ""},
                                  {item.bookingDetails.kids0_12 +
                                    item.bookingDetails.kids13_17 >
                                  0
                                    ? ` ${
                                        item.bookingDetails.kids0_12 +
                                        item.bookingDetails.kids13_17
                                      } enfant${
                                        item.bookingDetails.kids0_12 +
                                          item.bookingDetails.kids13_17 >
                                        1
                                          ? "s"
                                          : ""
                                      }`
                                    : " pas d'enfants"}
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="mt-4 flex flex-col sm:flex-row gap-2">
                            <button
                              onClick={() => handleRemove(item.id)}
                              disabled={isLoading}
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md transition disabled:opacity-50"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                              Supprimer
                            </button>
                            <button
                              onClick={() => handlePaySingle(item)}
                              disabled={isLoading}
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-md transition disabled:opacity-50"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                />
                              </svg>
                              Payer maintenant
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Total */}
                  <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-medium text-gray-700">Total</span>
                      <span className="text-xl font-bold text-amber-600">
                        {calculateTotal()} $
                      </span>
                    </div>
                    <button
                      onClick={handlePayAll}
                      disabled={isLoading || cartItems.length === 0}
                      className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium rounded-lg shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        />
                      </svg>
                      Payer tout le panier
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

export default CartModal;