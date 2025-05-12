import { useState, useEffect, useRef, useCallback } from "react";
import { FaSearch, FaTimes, FaArrowLeft } from "react-icons/fa";
import { generateSlug } from "./Slugify";
import { Link } from "react-router-dom";

const SearchBar = ({ onResultSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const searchRef = useRef(null);

  const fetchSearchResults = useCallback(async (query) => {
    if (query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://kayanmarrakech.com/Data_services.php?query=${encodeURIComponent(query)}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSearchResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Search error:", err);
      setError("Erreur lors de la recherche. Veuillez réessayer.");
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSearchResults(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, fetchSearchResults]);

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
    setSearchQuery(result.title);
    onResultSelect?.(result);
    setIsExpanded(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setError(null);
  };

  return (
    <div className="relative" ref={searchRef}>
      {/* Mobile trigger button */}
      <button
        onClick={() => setIsExpanded(true)}
        className="md:hidden p-2 text-gray-700 hover:text-red-500 transition-colors"
        aria-label="Ouvrir la recherche"
      >
        <FaSearch size={22} />
      </button>

      {/* Desktop search */}
      <div className="hidden md:flex items-center bg-white rounded-full shadow-sm border border-gray-200 focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-100 transition-all duration-200">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          placeholder="Rechercher..."
          className="w-full py-2 px-4 pr-8 rounded-l-full focus:outline-none text-gray-700 placeholder-gray-400"
          aria-label="Champ de recherche"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="text-gray-400 hover:text-gray-600 p-2 transition-colors"
            aria-label="Effacer la recherche"
          >
            <FaTimes size={14} />
          </button>
        )}
        <button
          type="button"
          className="bg-red-500 text-white p-2 rounded-r-full hover:bg-red-600 transition-colors"
          aria-label="Lancer la recherche"
        >
          <FaSearch size={16} />
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      {isExpanded && (
        <div className="fixed inset-0 bg-white z-50 md:hidden animate-fadeIn">
          {/* Search header */}
          <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-600 p-1 hover:text-gray-800 transition-colors"
                aria-label="Fermer la recherche"
              >
                <FaArrowLeft size={20} />
              </button>
              
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  placeholder="Rechercher un voyage..."
                  className="w-full py-3 px-5 pr-10 bg-gray-50 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400 focus:bg-white border-0 text-gray-800 placeholder-gray-400"
                />
                {searchQuery ? (
                  <button
                    onClick={clearSearch}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <FaTimes size={16} />
                  </button>
                ) : (
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <FaSearch size={16} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results container */}
          <div className="p-4 overflow-y-auto h-[calc(100vh-72px)]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-8 space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-500"></div>
                <p className="text-gray-500 text-sm">Recherche en cours...</p>
              </div>
            ) : error ? (
              <div className="text-center py-6">
                <p className="text-red-500 font-medium">{error}</p>
                <button 
                  onClick={() => fetchSearchResults(searchQuery)}
                  className="mt-3 px-4 py-2 bg-red-500 text-white rounded-full text-sm hover:bg-red-600 transition-colors"
                >
                  Réessayer
                </button>
              </div>
            ) : searchResults.length > 0 ? (
              <div className="space-y-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2">
                  {searchResults.length} résultat{searchResults.length > 1 ? 's' : ''} trouvé{searchResults.length > 1 ? 's' : ''}
                </p>
                {searchResults.map((result) => (
                  <Link
                    to={`/service/${generateSlug(result.title)}`}
                    key={result.id}
                    onClick={() => handleSelectResult(result)}
                    className="block p-4 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors border border-gray-100 shadow-xs"
                  >
                    <h3 className="font-medium text-red-600">{result.title}</h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {result.description}
                    </p>
                  </Link>
                ))}
              </div>
            ) : searchQuery.length >= 2 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center bg-gray-100 rounded-full">
                  <FaSearch className="text-gray-400" size={20} />
                </div>
                <p className="text-gray-500 font-medium">Aucun résultat trouvé</p>
                <p className="text-sm text-gray-400 mt-1">
                  Essayez avec d'autres mots-clés
                </p>
              </div>
            ) : (
              <div className="py-6">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2 mb-3">
                  Suggestions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Marrakech", "Sahara", "Atlas", "Agadir", "Circuit", "Désert"].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-full text-sm text-gray-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Desktop results dropdown */}
      {isExpanded && !isLoading && searchResults.length > 0 && (
        <div className="absolute top-full right-0 mt-1 w-full bg-white rounded-lg shadow-lg z-50 border border-gray-100 max-h-[50vh] overflow-y-auto hidden md:block">
          {searchResults.map((result) => (
            <Link
              to={`/service/${generateSlug(result.title)}`}
              key={result.id}
              onClick={() => handleSelectResult(result)}
              className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
            >
              <h3 className="font-medium text-red-600">{result.title}</h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {result.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;