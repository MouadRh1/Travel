import { useState, useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { FiX, FiCheck, FiMapPin } from "react-icons/fi";
import { generateSlug } from "./Slugify";
import { Link } from "react-router-dom";
const SearchBar = ({ onResultSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const searchRef = useRef(null);

  const fetchSearchResults = async (query) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://kayanmarrakech.com/Data_services.php?query=${query}`
      );
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchSearchResults(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectResult = (result) => {
    setSelectedResult(result);
    setSearchQuery(result.title);
    onResultSelect && onResultSelect(result);
    setIsExpanded(false);
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="flex items-center">
        {/* Bouton de recherche mobile */}
        <button
          onClick={() => setIsExpanded(true)}
          className="md:hidden p-2 text-gray-900 hover:text-red-500"
        >
          <FaSearch size={30} />
        </button>

        {/* Champ de recherche desktop */}
        <div
          className={`hidden md:flex items-center transition-all duration-300 ${
            isExpanded ? "w-64" : "w-48"
          }`}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Rechercher..."
            className="w-full py-2 px-5 rounded-l-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            className="bg-red-500 text-white p-2 rounded-r-full hover:bg-red-600"
          >
            <FaSearch size={18} />
          </button>
        </div>
      </div>

      {/* Overlay et résultats mobile */}
      {isExpanded && (
        <div className="fixed inset-0  bg-black bg-opacity-50 z-40 md:hidden">
          <div className="bg-white p-4">
            <div className="flex items-center mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                placeholder="Rechercher un voyage..."
                className="flex-1 py-2 px-3 border border-gray-300 rounded-l-full focus:outline-none"
              />
              <button
                onClick={() => setIsExpanded(false)}
                className="bg-red-400 hover:bg-red-600 p-2 rounded-r-full"
              >
                <FiX size={25} />
              </button>
            </div>

            {isLoading && <div className="text-center py-4">Chargement...</div>}

            {searchResults.length > 0 && (
              <div className="max-h-60 overflow-y-auto">
                {searchResults.map((result) => (
                  <Link
                    to={`service/${generateSlug(result.title)}`}
                    key={result.id}
                    onClick={() => handleSelectResult(result)}
                    className="p-3 border-b hover:bg-gray-100 cursor-pointer"
                  >
                    <div className="font-medium">{result.title}</div>
                    <div className="text-sm text-gray-500">
                      {result.description}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Résultats desktop */}
      {isExpanded && searchResults.length > 0 && (
        <div className="absolute top-full right-0 mt-1 w-full bg-white rounded-md shadow-lg z-50 border border-gray-200 max-h-96 overflow-y-auto hidden md:block">
          {searchResults.map((result) => (
            <Link
              to={`service/${generateSlug(result.title)}`}
              key={result.id}
              onClick={() => handleSelectResult(result)}
              className="px-5 hover:bg-gray-100 cursor-pointer"
            >
              <div className="font-medium">{result.title}</div>
              <div className="text-sm text-gray-500 line-clamp-2 md:line-clamp-4 lg:line-clamp-6">
                {result.description}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
