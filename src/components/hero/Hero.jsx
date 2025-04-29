import React from "react";
import Location from "./Location";
import Date from "./Date";
import Guests from "./Guests";
import { FaSearch } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import videoBg from "../../assets/img/Suggestion/bg-travel.mp4"; // Assure-toi d'avoir la vidéo ici
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate()
  return (
    <div className="relative flex flex-col justify-between h-[90vh] text-white">
      {/* 🎥 Vidéo en arrière-plan */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
      >
        <source src={videoBg} type="video/mp4" />
        Votre navigateur ne supporte pas les vidéos HTML5.
      </video>

      {/* 🔳 Filtre sombre pour améliorer la lisibilité */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* 🏆 Titre principal */}
      <div className="relative text-center flex flex-col items-center justify-center flex-grow">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
            <Typewriter
              words={[
                "Discover Your Next Adventure",
                "Explore The World",
                "Find Your Perfect Getaway",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </span>
        </h1>
        {/* <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Uncover hidden gems and create unforgettable memories with our curated
          travel experiences
        </p> */}
      </div>

      {/* 🔍 Barre de recherche */}
      <div className="relative flex flex-col md:flex-row items-center justify-center md:justify-between bg-white/95 shadow-lg rounded md:rounded-full p-4 max-w-5xl w-[90%] mx-auto -mb-[60px]">
        <Location />
        <Date />
        <Guests />
        <button
        onClick={()=>navigate('/reservation')}
         className="bg-red-600 hover:bg-red-700 text-white px-3 py-3 rounded-full flex items-center justify-center">
          <FaSearch size={24} />
        </button>
      </div>
    </div>
  );
}
