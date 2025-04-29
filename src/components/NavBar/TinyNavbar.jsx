import React from "react";
import styles from "./TinyNavbar.module.css";
import { useTranslation } from "react-i18next";
import { FaGlobe, FaPhoneAlt } from "react-icons/fa";
import icon1 from "/src/Pics/bookingicon.png";
import icon2 from "/src/Pics/viatoricon.png";
import icon3 from "/src/Pics/tripadvisoricon.png";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

const TinyNavbar = ({ selectedCurrency, setSelectedCurrency }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div
      style={{ backgroundColor: "rgb(12, 21, 67)" }}
      className={`h-12 fixed flex justify-between z-50 w-full px-4`}
    >
      {/* Phone Number (Left) */}
      <div className="flex items-center gap-3">
        <div className={`flex items-center ${styles.phoneInfo}`}>
          <a href="tel:0663607129">
            <FaPhoneAlt size={20} className="text-green-500" />
          </a>
          {/* Green phone icon */}
          <a href="tel:0663607129" className="hidden md:block text-white">
            +212-663-607-129
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href="mailto:urmail@gmail.com">
            <MdEmail size={25} className="text-green-500" />
          </a>
          <a
            href="mailto:urmail@gmail.com"
            className="hidden md:block text-white"
          >
            urmail@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href="https://wa.me/212676911136" target="_blank">
            <FaWhatsapp size={25} className="text-green-500" />
          </a>
          <a
            href="https://wa.me/212676911136"
            target="_blank"
            className="hidden md:block text-white"
          >
            0676911136
          </a>
        </div>
      </div>

      {/* Logos (Center) */}
      <div className="flex items-center">
        <div className="flex items-center gap-3">
          <img src={icon1} alt="Logo 1" className={styles.logo} />
          <img src={icon2} alt="Logo 2" className={styles.logo} />
          <img src={icon3} alt="Logo 3" className={styles.logo} />
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              id="currency"
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="
                      bg-[#0a1238]        
                      border-2           
                      border-white        
                      text-white          
                      px-4                
                      py-1.5              
                      cursor-pointer      
                      mx-[15px]           
                      text-xs             
                      font-semibold       
                      rounded-full        
                      transition-all      
                      duration-300        
                      ease-in-out         
                      flex                
                      items-center        
                      justify-center     
                      gap-1.5             
                      font-sans          
                      hover:[#0a1238]      
                      hover:text-white
                      hover:border-[#0a1238] 
                      focus:outline-none  
                      focus:ring-2        
                      focus:ring-blue-200 
                      active:scale-95     
                      shadow-sm  
                      cursor-pointer         
  "
            >
              <option value="MAD">MAD (د.م)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
            
          </div>
        </div>
        {/* Language Button (Right) */}
        <button
          className={styles.languageButton}
          onClick={() =>
            i18n.changeLanguage(
              i18n.language === "english" ? "francais" : "english"
            )
          }
        >
          <FaGlobe /> {/* Globe icon */}
          {i18n.language === "english" ? "FRANCAIS" : "ENGLISH"}
        </button>
      </div>
    </div>
  );
};

export default TinyNavbar;
