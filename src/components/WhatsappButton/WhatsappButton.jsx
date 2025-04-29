import React from 'react';
import './WhatsAppButton.css';
const WhatsAppButton = () => {
  // Replace with your phone number (with country code, no "+" sign)
  const phoneNumber = '+212 652454047'; // Example phone number
  const message = 'Hello, I have a question!'; // Pre-filled message

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a href={whatsappURL} target="_blank" rel="noopener noreferrer">
      <button className="whatsapp-button">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp_Logo_2022.png"
          alt="WhatsApp"
          className="whatsapp-icon"
        />
      </button>
    </a>
  );
};

export default WhatsAppButton;
