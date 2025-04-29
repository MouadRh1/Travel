import React from 'react';
import tripadvisorLogo from "../../Pics/logos/bookinglogo.png";
import bookingLogo from "../../Pics/logos/viator7787.png"; 
import viatorLogo from "../../Pics/logos/tripadvisorlogo.png";
import tripLogo from '../../Pics/logos/tripadvisorlogo.png'

const ReviewsHome = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Trusted by Travelers
        </h1>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Rated excellent by our customers across platforms
        </p>
      </div>

      {/* Rating Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {/* TripAdvisor Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <div className="p-6">
            <div className="flex justify-center mb-4">
              <img 
                src={tripLogo}
                alt={tripLogo}
                className="h-12 object-contain"
              />
            </div>
            <div className="flex justify-center mb-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-center text-gray-700 mb-4">
              "Best tour experience we've had!"
            </p>
            <div className="text-center">
              <span className="inline-block bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                100+ Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Scrolling Testimonials */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-lg overflow-hidden md:col-span-2">
          <div className="p-6 h-full flex flex-col justify-center">
            <div className="overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="mx-4 text-lg font-medium text-gray-700 inline-block">
                    "Amazing guides!" • "Perfect organization" • "Unforgettable experience" •
                  </span>
                ))}
              </div>
            </div>
            <button className="mt-6 self-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-full transition duration-300 transform hover:scale-105">
              Read All Testimonials
              <svg className="w-4 h-4 inline ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div className="text-center">
        <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-6">Our Partners</h3>
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          <img 
            src={tripadvisorLogo}
            alt="TripAdvisor" 
            className="h-20 cursor-pointer sm:h-22 opacity-80 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0"
          />
          <img 
            src={viatorLogo}
            alt="Viator" 
            className="h-20 cursor-pointer sm:h-22 opacity-80 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0"
          />
          <img 
            src={bookingLogo} 
            alt="Booking.com" 
            className="h-20 cursor-pointer sm:h-22 opacity-80 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0"
          />
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {['24/7 Support', 'Best Price Guarantee', 'Verified Reviews', 'Instant Confirmation'].map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-sm text-center">
            <div className="text-blue-500 mb-2">
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-700">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsHome;