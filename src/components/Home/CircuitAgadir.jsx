import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MdAccessTime } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { convertPrice } from "../util/ConvertPrice";
import { generateSlug } from "../util/Slugify";

const CircuitAgadir = ({ selectedCurrency }) => {
  const [services, setServices] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("https://kayanmarrakech.com/Data_services.php");
        const data = await response.json();
        const filtered = data.filter(service =>
          service.title.toLowerCase().startsWith("circuit")
        );
        setServices(filtered);
      } catch (error) {
        console.error("Erreur lors de la récupération des circuits Agadir :", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const loadMore = () => {
    setVisibleCount((prevCount) => prevCount + 6);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  } 

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-[100px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-8xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Circuits au <span className="text-blue-600">Maroc</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez nos circuits exceptionnels au Maroc, parfaits pour explorer la région.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, visibleCount).map((service, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-xl bg-white transition-all duration-500 hover:shadow-2xl"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  -{service.discount ?? 0}%
                </span>
              </div>

              <Link to={`service/${generateSlug(service.title)}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">
                      {convertPrice(service.price, selectedCurrency)}
                    </span>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    ⭐ {service.rating || "4.8"}
                  </span>
                </div>

                <Link
                  to={`service/${generateSlug(service.title)}`}
                  className="text-xl font-bold text-gray-900 hover:text-blue-600 block mb-2"
                >
                  {service.title}
                </Link>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 flex items-center gap-2 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    <MdAccessTime />
                    {service.duration || "Full day"}
                  </span>
                  <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    🚌 Transport included
                  </span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="bg-red-100 flex items-center gap-2 text-red-800 text-xs font-medium px-2.5 py-2 rounded">
                    <FaCalendarCheck />
                    Free cancellation
                  </span>
                  <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg shadow-md transform hover:scale-105 transition-all duration-300">
                    <Link
                      to={`service/${generateSlug(service.title)}`}
                      className="text-white font-medium flex items-center"
                    >
                      View details
                      <svg
                        className="h-5 w-5 ml-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < services.length && (
          <div className="text-center mt-16">
            <button
              onClick={loadMore}
              className="relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-full overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10 flex items-center">
                Load More
                <svg
                  className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CircuitAgadir;
