import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "/src/Pics/logos/Logotransparent1.png";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa";
import { useCart } from "../Context/CartContext";
import { motion } from "framer-motion";
import styles from "./NavBar.module.css";
import SearchBar from "../util/SearchButton";
import { convertPrice } from "../util/ConvertPrice";
const Navbar = ({ selectedCurrency }) => {
  // const [cartCount, setCartCount] = useState(0);
  // const { cartCount } = useCart(); //

  const [isVisible, setIsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null); // pour gérer les dropdowns
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { cartCount, cartItems, removeFromCart, markAsPaid } = useCart();

  // Ouvre ou ferme la modale
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
      setMenuOpen(false);
      setIsModalOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleDropdown = (name) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
  };
  const handleSearchResult = (result) => {
    // console.log("Résultat sélectionné:", result);
    // Redirection ou traitement du résultat
    // window.location.href = `/voyage/${result.id}`;
  };
  // Pour payer un seul élément
  const handleSinglePayment = async () => {};

  // Pour payer tout le panier
  const handlePayment = async () => {};
  const handleDelete = async (service_id) => {
    // console.log("Service ID:", service_id); // Vérifie que le bon ID est passé

    try {
      const response = await fetch(
        "https://kayanmarrakech.com/delete_reservation.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ service_id }), // Assure-toi que c'est bien 'service_id' et pas 'id'
        }
      );

      const data = await response.json();

      if (data.status === "success") {
      //  console.log("Réservation supprimée avec succès");
        removeFromCart(service_id);
      } else {
        // console.error(data.message);
      }
    } catch (error) {
      // console.error(
      //   "Erreur lors de la suppression de la réservation : ",
      //   error
      // );
    }
  };
  // useEffect(() => {
  //   // console.log("Panier mis à jour :", cartItems);  Log pour voir le panier après chaque modification
  // }, [cartItems]); // Cela sera déclenché à chaque fois que cartItems change

  return (
    <nav
      className={`${styles.navbar} ${
        isVisible ? styles.visible : styles.transparent
      }`}
    >
      {/* logo */}
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="logo" />
      </Link>

      {/* barre de recherche desktop */}
      <div className="hidden md:flex items-center space-x-4">
        <SearchBar onResultSelect={handleSearchResult} />
        {/* Autres icônes/boutons */}
      </div>

      {/* liens desktop */}
      <div className={`${styles.navLinks} ${styles.desktopOnly}`}>
        <Link
          to="/"
          className={`${styles.navItem} ${
            isVisible ? styles.blackText : styles.whiteText
          } ${isActive("/") ? styles.active : ""}`}
        >
          Home
        </Link>

        {/* Excursion au Maroc dropdown */}
        <div
          className={styles.dropdown}
          onMouseEnter={() => setDropdownOpen("excursions")}
          onMouseLeave={() => setDropdownOpen(null)}
        >
          <span
            className={`${styles.navItem} ${
              isVisible ? styles.blackText : styles.whiteText
            }`}
          >
            Excursion et Circuit
            <FaChevronDown className={styles.arrowIcon} />
          </span>
          <div
            className={`${styles.dropdownContent} ${
              dropdownOpen === "excursions" ? styles.show : ""
            }`}
          >
            <Link to="/excursion" className={styles.dropdownItem}>
              Excursion
            </Link>
            <Link to="/circuit" className={styles.dropdownItem}>
              Circuit
            </Link>
            {/* <Link to="/excursion-casablanca" className={styles.dropdownItem}>
              Excursion Casablanca
            </Link>
            <Link to="/excursion-fes" className={styles.dropdownItem}>
              Excursion Fès
            </Link> */}
          </div>
        </div>

        {/* Circuits dropdown */}
        {/* <div
          className={styles.dropdown}
          onMouseEnter={() => setDropdownOpen("circuits")}
          onMouseLeave={() => setDropdownOpen(null)}
        >
          <span
            className={`${styles.navItem} ${
              isVisible ? styles.blackText : styles.whiteText
            }`}
          >
            Circuits
            <FaChevronDown className={styles.arrowIcon} />
          </span>
          <div
            className={`${styles.dropdownContent} ${
              dropdownOpen === "circuits" ? styles.show : ""
            }`}
          >
            <Link to="/circuit-marrakesh" className={styles.dropdownItem}>
              Circuit Marrakesh
            </Link>
            <Link to="/circuit-agadir" className={styles.dropdownItem}>
              Circuit Agadir
            </Link>
            <Link to="/circuit-casablanca" className={styles.dropdownItem}>
              Circuit Casablanca
            </Link>
            <Link to="/circuit-essouira" className={styles.dropdownItem}>
              Circuit Essouira
            </Link>
            <Link to="/circuit-tangier" className={styles.dropdownItem}>
              Circuit Tangier
            </Link>
          </div>
        </div> */}

        <Link
          to="/contact"
          className={`${styles.navItem} ${
            isVisible ? styles.blackText : styles.whiteText
          } ${isActive("/contact") ? styles.active : ""}`}
        >
          Contact
        </Link>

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

              {/* Contenu */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                {cartCount === 0 ? (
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
                                {convertPrice(item.price, selectedCurrency)}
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
                                onClick={() => handleDelete(item.ID)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md transition"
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
                                onClick={() => handlePayment(item)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-md transition"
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
                      <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-medium text-gray-700">
                            Total
                          </span>
                          <span className="text-xl font-bold text-amber-600">
                            {cartItems.reduce((sum, item) => {
                              // Extraire le prix numérique
                              const price = item.price.replace(/[^\d.]/g, "");

                              // Appliquer la conversion du prix avec la fonction convertPrice
                              return (
                                sum +
                                parseFloat(
                                  convertPrice(price, selectedCurrency).replace(
                                    /[^\d.]/g,
                                    ""
                                  )
                                )
                              );
                            }, 0)}{" "}
                            {selectedCurrency === "MAD"
                              ? "د.م"
                              : selectedCurrency}{" "}
                            {/* Affiche la devise dynamique */}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={handlePayment}
                        className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium rounded-lg shadow-md transition flex items-center justify-center gap-2"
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
      </div>

      {/* boutons mobile */}
      <div className={styles.mobileButtons}>
        <div className="flex items-center space-x-4">
          <SearchBar onResultSelect={handleSearchResult} />
        </div>
        <div className={styles.cartIcon} onClick={toggleModal}>
          <FiShoppingCart size={28} />
          {cartCount > 0 && (
            <span className={styles.cartCount}>{cartCount}</span>
          )}
        </div>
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

              {/* Contenu */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                {cartCount === 0 ? (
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
                                onClick={() => handleDelete(item.ID)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md transition"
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
                                // onClick={() => handlePayment(item)}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-md transition"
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
                      <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-medium text-gray-700">
                            Total
                          </span>
                          <span className="text-xl font-bold text-amber-600">
                            {cartItems.reduce((sum, item) => {
                              // Extraire le prix numérique
                              const price = item.price.replace(/[^\d.]/g, "");

                              // Appliquer la conversion du prix avec la fonction convertPrice
                              return (
                                sum +
                                parseFloat(
                                  convertPrice(price, selectedCurrency).replace(
                                    /[^\d.]/g,
                                    ""
                                  )
                                )
                              );
                            }, 0)}
                            {selectedCurrency === "MAD"
                              ? "د.م"
                              : selectedCurrency}{" "}
                            {/* Affiche la devise dynamique */}
                          </span>
                        </div>
                      </div>
                      <button
                        // onClick={handlePayment}
                        className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium rounded-lg shadow-md transition flex items-center justify-center gap-2"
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
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <IoClose size={30} /> : <GiHamburgerMenu size={30} />}
        </button>
      </div>

      {/* menu mobile */}
      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.menuOpen : styles.menuClosed
        }`}
      >
        <button
          className={styles.closeButton}
          onClick={() => setMenuOpen(false)}
          aria-label="fermer le menu"
        >
          <IoClose size={40} />
        </button>

        <div className={styles.mobileNavLinks}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          {/* mobile dropdowns en simple liste cliquable */}
          <div className={styles.mobileDropdown}>
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleDropdown("excursions");
              }}
              className={styles.dropdownHeader}
            >
              Excursion et Circuit
              <FaChevronDown
                className={`${styles.arrowIcon} ${
                  dropdownOpen === "excursions" ? styles.rotate : ""
                }`}
              />
            </span>
            {dropdownOpen === "excursions" && (
              <div className={styles.mobileDropdownContent}>
                <Link
                  to="/excursion"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen(null);
                  }}
                >
                  Excursion
                </Link>
                <Link
                  to="/excursion"
                  onClick={() => setMenuOpen(false)}
                >
                  Circuit
                </Link>
                {/* <Link
                  to="/excursion-casablanca"
                  onClick={() => setMenuOpen(false)}
                >
                  Excursion Casablanca
                </Link>
                <Link to="/excursion-fes" onClick={() => setMenuOpen(false)}>
                  Excursion Fès
                </Link> */}
              </div>
            )}
          </div>

          {/* <div className={styles.mobileDropdown}>
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleDropdown("circuit");
              }}
              className={styles.dropdownHeader}
            >
              circuit
              <FaChevronDown
                className={`${styles.arrowIcon} ${
                  dropdownOpen === "circuit" ? styles.rotate : ""
                }`}
              />
            </span>
            {dropdownOpen === "circuit" && (
              <div className={styles.mobileDropdownContent}>
                <Link
                  to="/circuit-casablanca"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen(null);
                  }}
                >
                  Circuit CasaBlanca
                </Link>
                <Link to="/circuit-agadir" onClick={() => setMenuOpen(false)}>
                  Circuit Agadir
                </Link>
                <Link
                  to="/circuit-casablanca"
                  onClick={() => setMenuOpen(false)}
                >
                  Circuit Casablanca
                </Link>
                <Link to="/circuit-essouira" onClick={() => setMenuOpen(false)}>
                  Circuit Essouira
                </Link>
                <Link to="/circuit-tangier" onClick={() => setMenuOpen(false)}>
                  Circuit Tangier
                </Link>
              </div>
            )}
          </div> */}

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
