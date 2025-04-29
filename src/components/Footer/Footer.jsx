import React from 'react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaCcPaypal, FaCcMastercard, FaCcVisa } from 'react-icons/fa';
import logo from '/src/Pics/logos/logotransparent1.png';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div className="flex items-center">
                  <img src={logo} alt="Click Excursions Logo" className="h-12" />
                </div>
                <p className="text-gray-700">
                  Experience Morocco with Departures from Marrakech.
                </p>
                <div className="space-y-2">
                  <p className="text-gray-900 text-sm">
                    Membre de FNAVM & ARAVMS<br />
                    Decision N°**P/**<br />
                    Paiements sécurisés par PAYZONE, CMI, VISA, MC
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <h3 className="text-xl text-gray-900 font-bold">Contact us</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 mt-1 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:0663601129" className="text-gray-600 hover:text-gray-400 transition-colors">
                      +212 6 63 60 11 29
                    </a>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 mt-1 mr-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:marra1kech2@hotmail.com" className="text-gray-600 hover:text-gray-400 transition-colors">
                      marra1kech2@hotmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social and Payment */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-red-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <FaInstagram className="text-white text-lg" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <FaFacebookF className="text-white text-lg" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-green-500 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                <FaWhatsapp className="text-white text-lg" />
              </a>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Payment Methods</h3>
            <div className="flex space-x-4">
              <FaCcPaypal className="text-gray-400 hover:text-gray-700 text-3xl transition-colors" />
              <FaCcMastercard className="text-gray-400 hover:text-gray-700 text-3xl transition-colors" />
              <FaCcVisa className="text-gray-400 hover:text-gray-700 text-3xl transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Notre Site Web. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Powered by{' '}
              <a href="https://evomarketagency.com/" target="_blank" rel="noopener noreferrer" className="font-bold transition-colors group">
                <span className='group-hover:text-yellow-500'>Evo</span><span className='group-hover:text-blue-600'>Market</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;