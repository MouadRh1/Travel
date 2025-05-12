import React, { useState, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavTop from "../NavBar/NavTop";
import TinyNavbar from "../NavBar/TinyNavbar";
import Navbar from "../NavBar/NavBar";
import { CartProvider } from "../Context/CartContext";
import Footer from "../Footer/Footer";
import ScrollToTop from "../ScrollToTop";
import ContactPage from "../Home/Contact";
import CircuitAgadir from "../Home/CircuitAgadir";
import Excursion from "../Home/Excursion";
// import PaymentForm from "../util/PaiementPage";
import PaiementPage from "../util/PaiementPage";

// Lazy loaded components
const Home = lazy(() => import("../Home/Home"));
const ServiceItems = lazy(() => import("../ServiceItems/ServiceItems"));
const ServiceDetails = lazy(() => import("../ServiceItems/ServiceDetails"));
const NotFound = lazy(() => import("../Home/NotFound"));

export default function RoutesPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("MAD");

  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <TinyNavbar
          selectedCurrency={selectedCurrency}
          setSelectedCurrency={setSelectedCurrency}
        />
        <Navbar selectedCurrency={selectedCurrency} />
        <Suspense fallback={<div>Chargement...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/service" element={<ServiceItems />} />
            <Route
              path="/circuit"
              element={<CircuitAgadir selectedCurrency={selectedCurrency} />}
            />
            <Route
              path="/excursion"
              element={<Excursion selectedCurrency={selectedCurrency} />}
            />
            <Route path="/paiement" element={<PaiementPage/>} />

            <Route path="circuit-agadir" element={<CircuitAgadir />} />
            <Route path="/service/:title" element={<ServiceDetails />} />\
            <Route path="/contact" element={<ContactPage/>}/>
            <Route
              path="/circuit/service/:title"
              element={<ServiceDetails />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
