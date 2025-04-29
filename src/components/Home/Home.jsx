import React, { useState, Suspense, lazy } from 'react';
import TinyNavbar from '../NavBar/TinyNavbar';
import { FloatingWhatsApp } from 'react-floating-whatsapp';
import logo from "/src/Pics/logos/logotransparent1.png";
import '../TranslatationButton/i18n';

// Lazy loaded components
const Hero = lazy(() => import('../hero/Hero'));
const CardComponents = lazy(() => import('../HeaderMiddle/CardComponents'));
const ServiceItems = lazy(() => import('../ServiceItems/ServiceItems'));
const ReviewsHome = lazy(() => import('../ReviewsHome/ReviewsHome'));

export default function Home() {
  const [selectedCurrency, setSelectedCurrency] = useState("EUR");

  return (
    <div>
      <TinyNavbar
        selectedCurrency={selectedCurrency}
        setSelectedCurrency={setSelectedCurrency}
      />

      <Suspense fallback={<div>Chargement...</div>}>
        <Hero />
        <CardComponents />
        <ServiceItems selectedCurrency={selectedCurrency} />
        <ReviewsHome />
      </Suspense>

      <FloatingWhatsApp
        phoneNumber='+212 6 52454047'
        message="Hello, I have a question!"
        accountName="Support"
        statusMessage="Online"
        avatar={logo}
      />
    </div>
  );
}
