import { useNavigate } from "react-router-dom";
import videoBg from "../../../assets/img/Suggestion/bg-travel.mp4";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[85vh] overflow-hidden shadow-2xl">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoBg} type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>
      
      {/* Bouton de retour */}
      <button 
        onClick={() => navigate(-1)} // Retour à la page précédente
        className="absolute top-1/4 left-3 md:left-6 z-10 bg-white/90 hover:bg-white text-gray-800 font-semibold py-1 md:py-2 px-2 md:px-4 rounded-lg shadow-md transition-all duration-300 flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Retour
      </button>
    </div>
  );
}

export default HeroSection;